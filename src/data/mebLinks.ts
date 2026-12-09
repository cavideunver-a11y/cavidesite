import { MebPlatformLink } from '../types';

export const MEB_PLATFORMS: MebPlatformLink[] = [
  {
    id: 'eba',
    name: 'EBA — Eğitim Bilişim Ağı',
    shortTitle: 'EBA',
    description:
      'Millî Eğitim Bakanlığının resmi dijital eğitim portalı. Ders videoları, etkileşimli içerikler, EBA Akademi ve ödev takibi.',
    url: 'https://www.eba.gov.tr',
    category: 'MEB Resmi Portal',
    accentColor: 'blue',
  },
  {
    id: 'mebi',
    name: 'MEBİ — Bireysel Öğrenme Platformu',
    shortTitle: 'MEBİ',
    description:
      'Öğrencilerin kendi hızlarında konu tekrarı yapabilecekleri, soru bankaları ve kişiselleştirilmiş çalışma planları içeren MEB platformu.',
    url: 'https://mebi.eba.gov.tr',
    category: 'Bireysel Öğrenme',
    accentColor: 'emerald',
  },
  {
    id: 'oba',
    name: 'ÖBA — Öğretmen Bilişim Ağı',
    shortTitle: 'ÖBA',
    description:
      'Öğretmenlerin mesleki gelişim eğitimlerine, seminer içeriklerine ve dijital öğretmen kaynaklarına ulaştığı resmi platform.',
    url: 'https://www.oba.gov.tr',
    category: 'Öğretmen Gelişimi',
    accentColor: 'indigo',
  },
  {
    id: 'mufredat',
    name: 'MEB Öğretim Programları',
    shortTitle: 'Müfredat',
    description:
      'Türkiye Yüzyılı Maarif Modeli ve Bilişim Teknolojileri ve Yazılım dersi güncel öğretim programları ve kazanım dokümanları.',
    url: 'https://mufredat.meb.gov.tr',
    category: 'Öğretim Programı',
    accentColor: 'amber',
  },
  {
    id: 'guvenliweb',
    name: 'Güvenli Web ve Dijital Farkındalık',
    shortTitle: 'Güvenli Web',
    description:
      'Öğrenciler ve veliler için siber zorbalıkla mücadele, güvenli internet kullanımı ve dijital okuryazarlık rehberleri.',
    url: 'https://www.guvenliweb.org.tr',
    category: 'Siber Güvenlik',
    accentColor: 'teal',
  },
  {
    id: 'scratch',
    name: 'Scratch Blok Kodlama Stüdyosu',
    shortTitle: 'Scratch',
    description:
      '5. ve 6. sınıf algoritma ve blok tabanlı programlama derslerinde doğrudan tarayıcı üzerinden oyun ve animasyon geliştirme aracı.',
    url: 'https://scratch.mit.edu',
    category: 'Blok Kodlama',
    accentColor: 'rose',
  },
];
