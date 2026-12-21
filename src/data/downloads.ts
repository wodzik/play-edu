// Darmowe materiały do pobrania (strona /bank-pomyslow).
// PDF-y leżą w public/materialy/. Nowy plik: wrzuć PDF i dopisz wiersz w odpowiedniej grupie.

export type Download = { title: string; file: string };

export const playIdeas: Download[] = [
  { title: 'Głośne czytanie, wielkie kodowanie', file: 'glosne-czytanie-wielkie-kodowanie.pdf' },
  { title: 'Koduj z dzieckiem na plaży', file: 'koduj-z-dzieckiem-na-plazy.pdf' },
  { title: 'Zabawa „Programujemy kropki”', file: 'zabawa-programujemy-kropki.pdf' },
  { title: 'Zabawa w piratów', file: 'zabawa-w-piratow.pdf' },
  { title: 'Zabawa w testera', file: 'zabawa-w-testera.pdf' },
  { title: 'Zabawa z rysowaniem', file: 'zabawa-z-rysowaniem.pdf' },
];

export const paperAcademy: Download[] = [
  { title: 'Algorytm hodowli cebuli', file: 'algorytm-hodowli-cebuli.pdf' },
  { title: 'Algorytm mycia rąk', file: 'algorytm-mycia-rak.pdf' },
];

export const buildIt: Download[] = [
  { title: 'Kwiat', file: 'zbuduj-to-sam-kwiat.pdf' },
  { title: 'Pszczoła', file: 'zbuduj-to-sam-pszczola.pdf' },
];
