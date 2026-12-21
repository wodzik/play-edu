// Dane wspólne dla całej strony: kontakt, menu, social media, formularz.
// Zmiana tutaj zmienia nagłówek, stopkę i stronę kontaktu naraz.

export const site = {
  name: 'Play Edu',
  tagline: 'Zabawy z kodowaniem',
  // Adres strony w linkach kanonicznych, podglądzie linku i przekierowaniu formularza.
  // Na czas testów CI podstawia zmienną repo SITE_URL (np. https://nowa.play-edu.pl); docs/deploy.md.
  url: import.meta.env.PUBLIC_SITE_URL || 'https://play-edu.pl',
  description:
    'Kodowanie bez ekranów dla dzieci w wieku 3–10 lat. Playbooki, pacynka Ada Pixel, darmowe materiały i szkolenia dla nauczycieli. Lucyna Wodzikowska.',
  author: 'Lucyna Wodzikowska',
  phone: '534 123 350',
  phoneHref: 'tel:+48534123350',
  email: 'kontakt@play-edu.pl',
};

// Klucz Web3Forms (https://web3forms.com). Klucz jest publiczny z założenia:
// pozwala tylko wysyłać wiadomości na adres, który go wygenerował.
export const web3formsKey = '0374538b-5276-4495-940b-a10e8e183a76';

export const nav = [
  { href: '/', label: 'Start' },
  { href: '/poznajmy-sie', label: 'Poznajmy się' },
  { href: '/ada-pixel', label: 'Ada Pixel' },
  { href: '/bank-pomyslow', label: 'Inspiracje' },
  { href: '/szkolenie-stacjonarne', label: 'Szkolenia' },
  { href: '/galeria', label: 'W obiektywie' },
  { href: '/skontaktuj-sie-ze-mna', label: 'Kontakt' },
];

export const socials = [
  { href: 'https://www.facebook.com/playedupl/', label: 'Facebook', icon: 'facebook' },
  { href: 'https://www.instagram.com/playedupl/', label: 'Instagram', icon: 'instagram' },
  { href: 'https://www.linkedin.com/in/lucyna-wodzikowska/', label: 'LinkedIn', icon: 'linkedin' },
] as const;
