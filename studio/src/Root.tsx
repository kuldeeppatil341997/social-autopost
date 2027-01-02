import React from 'react';
import {Composition, registerRoot} from 'remotion';
import {Video, FPS, totalFrames, Cfg} from './engine';
import {makardhwaj} from './videos/makardhwaj';
import {ALL} from './videos/all';
import {Cover, CoverSpec} from './cover';
import {Still} from 'remotion';
import {LogoIcon, LogoFull, Watermark, WatermarkText, WatermarkHandle} from './logo';
const COVERS: Record<string, CoverSpec> = {
  Makardhwaj: {scene: 8, at: 8, pill: 'ANSUNI KATHA', title: 'HANUMAN KA\nBETA?', sub: 'Pita vs Putra'},
  Barbarik: {scene: 0, at: 60, pill: 'MAHABHARAT KA', title: '3 BAAN.\nEK PAL.', sub: 'Phir bhi sheesh de diya', red: 'PAL'},
  Eklavya: {scene: 7, at: 10, pill: 'GURU DAKSHINA', title: 'EK\nANGOOTHA.', sub: 'Bina sikhaye shishya', red: 'ANGOOTHA'},
  Ghatotkach: {scene: 0, at: 40, pill: 'PANDAVON KA', title: 'RAAKSHAS\nBETA.', sub: 'Jiski maut par Krishna muskuraaye', red: 'RAAKSHAS'},
  Ravan: {scene: 0, at: 40, pill: 'JANAM SE NAHI THE', title: 'RAAVAN KE\n10 SIR.', sub: 'Asli kahani', red: 'SIR'},
  Abhimanyu: {scene: 5, at: 60, pill: 'SIRF 16 SAAL', title: 'EK AKELA.\n7 MAHARATHI.', sub: 'Chakravyuh ka sach', red: '7'},
  Karna: {scene: 1, at: 80, pill: 'SURYA PUTRA', title: 'KAVACH KA\nDAAN.', sub: 'Jaan kar bhi de diya', red: 'DAAN'},
  Jatayu: {scene: 4, at: 20, pill: 'EK BOODHA PAKSHI', title: 'RAAVAN SE\nYUDDH.', sub: 'Pehla yoddha', red: 'YUDDH'},
  Shravan: {scene: 1, at: 30, pill: 'EK TEER, EK SHRAAP', title: 'SHRAVAN\nKUMAR.', sub: 'Dashrath ki galti', red: 'KUMAR'},
  Nachiketa: {scene: 4, at: 200, pill: 'MAUT SE SAWAAL', title: 'NACHIKETA.', sub: 'Yamraj ke 3 vardaan'},
  Bhishma: {scene: 0, at: 40, pill: 'MAUT BHI RUKI', title: 'BAANON KI\nSHAIYYA.', sub: '58 din ka intezaar', red: 'SHAIYYA'},
  BalHanuman: {scene: 0, at: 40, pill: 'EK BAALAK NE', title: 'SOORAJ\nNIGLA.', sub: 'Hanuman naam ka rahasya', red: 'NIGLA'},
  Amba: {scene: 0, at: 70, pill: 'BHISHMA KI MAUT', title: 'DOOSRA\nJANM.', sub: 'Amba ka badla', red: 'JANM.'},
  Gandhari: {scene: 0, at: 75, pill: 'MAA KI EK NAZAR', title: 'LOHE KA\nSHARIR.', sub: 'Bas ek jagah chhodkar', red: 'SHARIR.'},
  Sahadev: {scene: 10, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'सहदेव चुप\nक्यों रहा?', sub: 'महाभारत का अनसुना सच', red: 'क्यों'},
  Jarasandh: {scene: 7, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'दो टुकड़ों में\nजन्म?', sub: 'जरासंध की कथा', red: 'जन्म?'},
  Urmila: {scene: 11, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'लक्ष्मण 14 साल\nक्यों नहीं सोए?', sub: 'उर्मिला का त्याग', red: 'क्यों'},
  KaalBhairav: {scene: 3, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'ब्रह्मा का पाँचवाँ\nसिर किसने काटा?', sub: 'काल भैरव की कथा', red: 'किसने'},
  Ekadashi: {scene: 8, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'एकादशी\nकौन हैं?', sub: 'एक देवी, जिसने विष्णु को बचाया', red: 'कौन'},
  HanumanShani: {scene: 7, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'शनि पर तेल\nक्यों चढ़ता है?', sub: 'हनुमान और शनि की लोककथा', red: 'क्यों'},
  VivahPanchami: {scene: 7, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'इस दिन शादी\nक्यों नहीं होती?', sub: 'राम-सीता का विवाह दिवस', red: 'क्यों'},
  GitaShrota: {scene: 8, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'गीता किस-किसने\nसुनी थी?', sub: 'अर्जुन के अलावा तीन और', red: 'किस-किसने'},
  Dattatreya: {scene: 9, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'त्रिदेव बने\nबच्चे?', sub: 'अनसूया और दत्तात्रेय की कथा', red: 'बच्चे?'},
  AnuGita: {scene: 5, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'अर्जुन गीता\nभूल गए थे?', sub: 'कृष्ण भी दोबारा नहीं सुना पाए', red: 'भूल'},
  TulsiShiv: {scene: 9, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'शिव पर तुलसी\nक्यों नहीं?', sub: 'वृंदा और जलंधर की कथा', red: 'क्यों'},
  KartikeyaRooth: {scene: 9, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'कार्तिकेय ने कैलाश\nक्यों छोड़ा?', sub: 'शिव पुराण की कथा', red: 'क्यों'},
  Kharmas: {scene: 6, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'खरमास में शादी\nक्यों नहीं?', sub: 'सूर्य के रथ में गधे की कथा', red: 'क्यों'},
  Mokshada: {scene: 6, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'पिता को नरक से\nकैसे बचाया?', sub: 'मोक्षदा एकादशी की कथा', red: 'कैसे'},
  Pippalad: {scene: 8, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'शनि देव को\nकिसने गिराया?', sub: 'पीपल और पिप्पलाद की कथा', red: 'किसने'},
  Durva: {scene: 7, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'गणेश जी को दूर्वा\nक्यों चढ़ती है?', sub: 'अनलासुर की कथा', red: 'क्यों'},
  KrishnaAnt: {scene: 11, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'कृष्ण को\nकिसने मारा?', sub: 'मौसल पर्व की कथा', red: 'किसने'},
  HanumanSindoor: {scene: 12, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'हनुमान जी को सिंदूर\nक्यों चढ़ता है?', sub: 'एक चुटकी सिंदूर की लोककथा', red: 'क्यों'},
  ShivJal: {scene: 8, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'शिवलिंग पर जल\nक्यों चढ़ता है?', sub: 'नीलकंठ की कथा', red: 'क्यों'},
  LakshmanTyag: {scene: 9, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'राम ने लक्ष्मण को\nमौत क्यों दी?', sub: 'उत्तरकांड का अनसुना सच', red: 'मौत'},
  Annapurna: {scene: 8, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'महादेव ने भिक्षा\nक्यों माँगी?', sub: 'अन्नपूर्णा जयंती की कथा', red: 'भिक्षा'},
  Ekdant: {scene: 9, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'बप्पा का दाँत\nकिसने तोड़ा?', sub: 'ब्रह्मांड पुराण की कथा', red: 'किसने'},
  Suvarchala: {scene: 10, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'हनुमान जी की\nपत्नी कौन?', sub: 'पराशर संहिता की कथा', red: 'पत्नी'},
  Natraj: {scene: 10, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'नटराज के पैर के\nनीचे कौन है?', sub: 'आर्द्रा दर्शन की कथा', red: 'कौन'},
  Mushak: {scene: 10, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'बप्पा का चूहा\nकौन था?', sub: 'गणेश पुराण की कथा', red: 'कौन'},
  Sudama: {scene: 9, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'सुदामा गरीब\nक्यों थे?', sub: 'चने की लोककथा', red: 'क्यों'},
  BheemHanuman: {scene: 10, at: 320, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'भीम पूँछ क्यों\nनहीं उठा पाए?', sub: 'महाभारत, वन पर्व की कथा', red: 'पूँछ'},
  Ketaki: {scene: 10, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'शिव पर केतकी\nक्यों नहीं?', sub: 'शिव पुराण की कथा', red: 'क्यों'},
  Saphala: {scene: 9, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'चोर को राज्य\nकैसे मिला?', sub: 'सफला एकादशी की कथा', red: 'कैसे'},
  NarayaniSena: {scene: 9, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'कृष्ण की सेना\nकृष्ण के खिलाफ?', sub: 'महाभारत, उद्योग पर्व की कथा', red: 'खिलाफ?'},
  RamSetu: {scene: 9, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'राम सेतु के पत्थर\nक्यों तैरे?', sub: 'नल और नील की कथा', red: 'क्यों'},
  RukminiHaran: {scene: 7, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'रुक्मिणी ने कृष्ण को\nचिट्ठी क्यों लिखी?', sub: 'रुक्मिणी अष्टमी की कथा', red: 'चिट्ठी'},
  RamKiBehen: {scene: 5, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'राम की बड़ी\nबहन कौन थीं?', sub: 'शांता की अनसुनी कथा', red: 'बहन'},
  GaneshTulsi: {scene: 7, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'बप्पा को तुलसी\nक्यों नहीं?', sub: 'ब्रह्मवैवर्त पुराण की कथा', red: 'तुलसी'},
  SankrantiTil: {scene: 6, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'मकर संक्रांति पर\nतिल क्यों?', sub: 'सूर्य और शनि की कथा', red: 'तिल'},
  VishnuNetra: {scene: 6, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'विष्णु अपनी आँख\nक्यों चढ़ाने चले?', sub: 'सुदर्शन चक्र की कथा', red: 'आँख'},
  DraupadiPanchPati: {scene: 8, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'द्रौपदी के पाँच\nपति क्यों?', sub: 'महादेव का वरदान', red: 'पाँच'},
  Kamdev: {scene: 7, at: 260, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'कामदेव राख\nक्यों हुए?', sub: 'शिव पुराण की कथा', red: 'राख'},
  HanumanRamayan: {scene: 7, at: 40, zoom: 1.12, oy: 120, pill: 'कालचित्र', title: 'हनुमान ने रामायण\nक्यों फेंकी?', sub: 'हनुमद् रामायण की लोककथा', red: 'क्यों'},
  Ashwatthama: {scene: 0, at: 60, pill: '5000 SAAL SE', title: 'AAJ BHI\nZINDA.', sub: 'Krishna ka shraap', red: 'ZINDA.'},
  Iravan: {scene: 5, at: 70, pill: 'KRISHNA BANE MOHINI', title: 'EK RAAT KI\nSHAADI.', sub: 'Phir balidaan', red: 'SHAADI.'},
  Kumbhakarna: {scene: 0, at: 40, pill: 'EK GALAT SHABD', title: '6 MAHINE\nNEEND.', sub: 'Kumbhakarna ka vardaan', red: 'NEEND.'},
  Shani: {scene: 0, at: 20, pill: 'SHANI KI EK NAZAR', title: 'GANESH KA\nSIR.', sub: 'Asli wajah', red: 'SIR'},
};

const list: Cfg[] = [makardhwaj, ...ALL];
const comps: Record<string, React.FC> = Object.fromEntries(list.map((c) => [c.id, () => <Video cfg={c} />]));
const Root: React.FC = () => (
  <><Still id="Watermark" component={Watermark} width={640} height={120} /><Still id="WatermarkText" component={WatermarkText} width={520} height={90} /><Still id="WatermarkHandle" component={WatermarkHandle} width={520} height={90} />{(['A','B','C','D','E','F'] as const).map((k) => <React.Fragment key={k}><Still id={'LogoIcon-' + k} component={() => <LogoIcon k={k} />} width={1080} height={1080} /><Still id={'LogoFull-' + k} component={() => <LogoFull k={k} />} width={1080} height={1080} /></React.Fragment>)}{list.map((c) => <Still key={'c' + c.id} id={'Cover-' + c.id} component={() => <Cover cfg={c} spec={COVERS[c.id]} />} width={1080} height={1920} />)}{list.map((c) => <Composition key={c.id} id={c.id} component={comps[c.id]} durationInFrames={totalFrames(c)} fps={FPS} width={1080} height={1920} />)}</>
);
registerRoot(Root);
