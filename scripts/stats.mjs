// Read-only: pulls performance numbers for every posted reel and writes state/<channel>/stats.json.
// Usage: node scripts/stats.mjs [--channel kaalchitra]
import path from 'node:path';
import {channels, graph, postedLogPath, readJSON, ROOT, secret, writeJSON, log} from './lib.mjs';

const OAUTH = process.env.GOOGLE_OAUTH_BASE || 'https://oauth2.googleapis.com';
const YT = 'https://www.googleapis.com/youtube/v3';
const IG_METRICS = ['views', 'reach', 'likes', 'comments', 'shares', 'saved', 'total_interactions', 'ig_reels_avg_watch_time', 'ig_reels_video_view_total_time'];
const only = process.argv.includes('--channel') ? process.argv[process.argv.indexOf('--channel') + 1] : null;

async function igInsights(id, token) {
  const out = {};
  const parse = (j) => { for (const m of j.data || []) out[m.name] = m.values?.[0]?.value ?? m.total_value?.value ?? null; };
  try { parse(await graph('GET', `${id}/insights`, {metric: IG_METRICS.join(',')}, token)); }
  catch {
    for (const m of IG_METRICS) {
      try { parse(await graph('GET', `${id}/insights`, {metric: m}, token)); } catch (e) { out[m + '_error'] = String(e.message).slice(0, 160); }
    }
  }
  try { const b = await graph('GET', id, {fields: 'like_count,comments_count,timestamp'}, token); out.like_count = b.like_count; out.comments_count = b.comments_count; } catch {}
  return out;
}

async function ytToken(c) {
  const res = await fetch(`${OAUTH}/token`, {method: 'POST', body: new URLSearchParams({client_id: secret(c.clientIdSecret), client_secret: secret(c.clientSecretSecret), refresh_token: secret(c.refreshTokenSecret), grant_type: 'refresh_token'})});
  const j = await res.json();
  if (!j.access_token) throw new Error('YouTube token refresh failed: ' + (j.error_description || j.error));
  return j.access_token;
}
async function yt(pathname, params, token) {
  const res = await fetch(`${YT}/${pathname}?${new URLSearchParams(params)}`, {headers: {Authorization: `Bearer ${token}`}});
  const j = await res.json();
  if (!res.ok) throw new Error(`YouTube ${pathname} failed (${res.status}): ${j.error?.message}`);
  return j;
}

for (const ch of channels()) {
  if (only && ch.name !== only) continue;
  const posted = readJSON(postedLogPath(ch.name), []);
  if (!posted.length) continue;
  const result = {fetchedAt: new Date().toISOString(), account: {}, reels: []};
  const byKey = new Map();
  const row = (p) => { const k = p.slug; if (!byKey.has(k)) { byKey.set(k, {slug: k}); result.reels.push(byKey.get(k)); } return byKey.get(k); };

  const igToken = secret(ch.instagram?.tokenSecret), igUser = secret(ch.instagram?.userIdSecret);
  if (igToken && igUser) {
    try { result.account.instagram = await graph('GET', igUser, {fields: 'followers_count,media_count,username'}, igToken); } catch (e) { result.account.instagram = {error: e.message}; }
    for (const p of posted.filter((x) => (x.platform || 'instagram') === 'instagram')) {
      const r = row(p); r.ig = {id: p.mediaId, url: p.permalink, postedAt: p.postedAt, ...(await igInsights(p.mediaId, igToken))};
    }
    log(ch.name, 'instagram done');
  }
  if (ch.youtube?.enabled) {
    try {
      const token = await ytToken(ch.youtube);
      try { const c = await yt('channels', {part: 'statistics,snippet', mine: 'true'}, token); result.account.youtube = {title: c.items?.[0]?.snippet?.title, ...c.items?.[0]?.statistics}; } catch (e) { result.account.youtube = {error: e.message}; }
      const ytPosts = posted.filter((x) => x.platform === 'youtube');
      for (let i = 0; i < ytPosts.length; i += 50) {
        const batch = ytPosts.slice(i, i + 50);
        const j = await yt('videos', {part: 'statistics,contentDetails,status', id: batch.map((b) => b.mediaId).join(',')}, token);
        const m = new Map(j.items.map((it) => [it.id, it]));
        for (const p of batch) { const it = m.get(p.mediaId); row(p).yt = {id: p.mediaId, url: p.permalink, postedAt: p.postedAt, duration: it?.contentDetails?.duration, status: it?.status, contentRating: it?.contentDetails?.contentRating, regionRestriction: it?.contentDetails?.regionRestriction, ...(it ? it.statistics : {missing: true})}; }
      }
      log(ch.name, 'youtube done');
    } catch (e) { result.account.youtube = {error: e.message}; }
  }
  for (const r of result.reels) {
    const meta = readJSON(path.join(ROOT, 'studio', 'videos', r.slug.replace(/^\d+-/, ''), 'post.json'), null);
    if (meta) { r.title = meta.title; r.music = meta.music; r.num = meta.num; }
  }
  writeJSON(path.join(ROOT, 'state', ch.name, 'stats.json'), result);
  log(ch.name, `wrote stats for ${result.reels.length} reels`);
}
