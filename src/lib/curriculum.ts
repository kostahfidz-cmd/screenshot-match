export const makhrajGroups = [
  { id: 'al-jauf', name: 'Al-Jauf', arabic: 'الجوف', description: 'Rongga mulut', theme: 'jauf', symbol: 'ا', intro: 'Huruf mad keluar dari rongga mulut dan tenggorokan, dengan panjang dasar dua harakat.' },
  { id: 'al-halq', name: 'Al-Halq', arabic: 'الحلق', description: 'Tenggorokan', theme: 'halq', symbol: 'ع', intro: 'Enam huruf keluar dari tiga bagian tenggorokan: bawah, tengah, dan atas.' },
  { id: 'al-lisan', name: 'Al-Lisan', arabic: 'اللسان', description: 'Lidah', theme: 'lisan', symbol: 'ل', intro: 'Delapan belas huruf keluar dari pangkal, tengah, tepi, dan ujung lidah.' },
  { id: 'asy-syafatan', name: 'Asy-Syafatan', arabic: 'الشفتان', description: 'Dua bibir', theme: 'syafatan', symbol: 'ب', intro: 'Empat huruf keluar dari bibir bawah atau pertemuan kedua bibir.' },
  { id: 'al-khaisyum', name: 'Al-Khaisyum', arabic: 'الخيشوم', description: 'Rongga hidung', theme: 'khaisyum', symbol: 'ن', intro: 'Ghunnah adalah suara dengung melalui rongga hidung, termasuk pada nun dan mim bertasydid.' },
] as const;
export type MakhrajId = typeof makhrajGroups[number]['id'];
export interface Letter { id: string; arabic: string; name: string; makhraj: MakhrajId; location: string; breath: string; voice: string; tongue: string; mouth: string; special: string }
const rows: [string,string,string,MakhrajId,string,string,string,string,string,string][] = [
['alif-mad','ا','Alif Mad','al-jauf','Rongga mulut dan tenggorokan','—','—','—','—','Mad 2 harakat'],
['ya-mad','ي','Ya Mad','al-jauf','Rongga mulut dan tenggorokan','—','—','—','—','Mad 2 harakat'],
['wau-mad','و','Wau Mad','al-jauf','Rongga mulut dan tenggorokan','—','—','—','—','Mad 2 harakat'],
['hamzah','ء','Hamzah','al-halq','Tenggorokan bawah','Jahr','Syiddah','Istifal','Inftah',''],
['ha','ه','Ha Besar','al-halq','Tenggorokan bawah','Hams','Rakhawah','Istifal','Inftah',''],
['ain','ع','Ain','al-halq','Tenggorokan tengah','Jahr','Tawassuth','Istifal','Inftah',''],
['ha-kecil','ح','Ha Kecil','al-halq','Tenggorokan tengah','Hams','Rakhawah','Istifal','Inftah',''],
['ghain','غ','Ghain','al-halq','Tenggorokan atas','Jahr','Rakhawah','Isti’la','Inftah',''],
['kha','خ','Kha','al-halq','Tenggorokan atas','Hams','Rakhawah','Isti’la','Inftah',''],
['qaf','ق','Qaf','al-lisan','Pangkal lidah','Jahr','Syiddah','Isti’la','Inftah','Qolqolah'],
['kaf','ك','Kaf','al-lisan','Pangkal lidah','Hams','Syiddah','Istifal','Inftah',''],
['jim','ج','Jim','al-lisan','Tengah lidah','Jahr','Syiddah','Istifal','Inftah','Qolqolah'],
['syin','ش','Syin','al-lisan','Tengah lidah','Hams','Rakhawah','Istifal','Inftah','Tafasysyi'],
['ya','ي','Ya','al-lisan','Tengah lidah','Jahr','Rakhawah','Istifal','Inftah','Lin'],
['dhad','ض','Dhad','al-lisan','Tepi lidah','Jahr','Rakhawah','Isti’la','Ithbaq','Istithalah'],
['lam','ل','Lam','al-lisan','Tepi lidah','Jahr','Tawassuth','Istifal','Inftah','Inhiraf'],
['nun','ن','Nun','al-lisan','Ujung lidah','Jahr','Tawassuth','Istifal','Inftah','Ghunnah'],
['ra','ر','Ra','al-lisan','Ujung lidah','Jahr','Tawassuth','Istifal','Inftah','Inhiraf, Takrir'],
['ta','ت','Ta','al-lisan','Ujung lidah','Hams','Syiddah','Istifal','Inftah',''],
['dal','د','Dal','al-lisan','Ujung lidah','Jahr','Syiddah','Istifal','Inftah','Qolqolah'],
['tha','ط','Tha','al-lisan','Ujung lidah','Jahr','Syiddah','Isti’la','Ithbaq','Qolqolah'],
['zay','ز','Zay','al-lisan','Ujung lidah','Jahr','Rakhawah','Istifal','Inftah','Shofr'],
['sin','س','Sin','al-lisan','Ujung lidah','Hams','Rakhawah','Istifal','Inftah','Shofr'],
['shad','ص','Shad','al-lisan','Ujung lidah','Hams','Rakhawah','Isti’la','Ithbaq','Shofr'],
['tsa','ث','Tsa','al-lisan','Ujung lidah','Hams','Rakhawah','Istifal','Inftah',''],
['dzal','ذ','Dzal','al-lisan','Ujung lidah','Jahr','Rakhawah','Istifal','Inftah',''],
['dzha','ظ','Dzha','al-lisan','Ujung lidah','Jahr','Rakhawah','Isti’la','Ithbaq',''],
['fa','ف','Fa','asy-syafatan','Bibir bawah','Hams','Rakhawah','Istifal','Inftah',''],
['wau','و','Wau','asy-syafatan','Bibir atas dan bawah','Jahr','Rakhawah','Istifal','Inftah','Lin'],
['ba','ب','Ba','asy-syafatan','Bibir atas dan bawah','Jahr','Syiddah','Istifal','Inftah','Qolqolah'],
['mim','م','Mim','asy-syafatan','Bibir atas dan bawah','Jahr','Tawassuth','Istifal','Inftah','Ghunnah'],
['ghunnah','نّ مّ','Ghunnah','al-khaisyum','Rongga hidung','—','—','—','—','Dengung'],
];
export const letters: Letter[] = rows.map(([id,arabic,name,makhraj,location,breath,voice,tongue,mouth,special]) => ({id,arabic,name,makhraj,location,breath,voice,tongue,mouth,special}));
export const practiceIds = ['harakat','sukun','tanwin','review'] as const;
export type PracticeId = typeof practiceIds[number];
export function getPractices(letter: Letter) {
  const a = letter.arabic;
  if (letter.id === 'ghunnah') return [
    {id: 'harakat' as const, title: 'Nun bertasydid', text: 'نَّ نِّ نُّ', note: 'Pertahankan dengung pada nun bertasydid.'},
    {id: 'sukun' as const, title: 'Mim bertasydid', text: 'مَّ مِّ مُّ', note: 'Pertahankan dengung pada mim bertasydid.'},
    {id: 'tanwin' as const, title: 'Bandingkan dengung', text: 'نَّ مَّ', note: 'Perhatikan suara yang keluar melalui hidung.'},
    {id: 'review' as const, title: 'Ulangi tanpa melihat', text: 'نّ مّ', note: 'Ulangi keduanya dengan tenang dan konsisten.'},
  ];
  if (letter.makhraj === 'al-jauf') {
    const text = letter.id === 'alif-mad' ? 'بَا تَا ثَا' : letter.id === 'ya-mad' ? 'بِي تِي ثِي' : 'بُو تُو ثُو';
    return practiceIds.map((id,i)=>({id, title:['Kenali huruf mad','Panjang dua harakat','Ulangi perlahan','Muraja’ah mandiri'][i] ?? 'Latihan',text,note:'Latihan suku kata, bukan kutipan ayat. Panjangkan dua harakat.'}));
  }
  return [
    {id:'harakat' as const,title:'Fathah, kasrah, dhammah',text:`${a}َ ${a}ِ ${a}ُ`,note:'Baca setiap harakat dengan jelas.'},
    {id:'sukun' as const,title:'Huruf sukun',text:`أَ${a}ْ إِ${a}ْ أُ${a}ْ`,note:'Perhatikan makhraj ketika huruf dimatikan.'},
    {id:'tanwin' as const,title:'Latihan tanwin',text:`${a}ً ${a}ٍ ${a}ٌ`,note:'Baca akhiran tanwin tanpa menambah harakat.'},
    {id:'review' as const,title:'Ulangi tiga harakat',text:`${a}ُ ${a}ِ ${a}َ`,note:'Ulangi secara mandiri dengan makhraj yang sama.'},
  ];
}
