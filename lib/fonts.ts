import localFont from 'next/font/local';

/* btiq digital — sistema tipográfico Editorial (Opción A).
   Playfair Display para momentos display (hero, section heads, claims italic).
   Inter como workhorse (UI, body, card titles, botones).
   JetBrains Mono para etiquetas técnicas.

   Los woff2 viven en assets/fonts (ver README ahí) y NO se descargan al
   compilar: next/font/google fallaba de forma intermitente y tumbaba el deploy.

   Son fuentes variables: el mismo archivo se declara una vez por peso, a
   propósito. Con un rango ('400 700') los textos en pesos no declarados (p. ej.
   Playfair 600) se verían distintos. El navegador descarga cada archivo una vez.

   unicode-range = subset latino de Google Fonts. Se repite en cada fuente porque
   next/font exige valores literales. adjustFontFallback evita layout shift. */

// Workhorse sans — reemplaza Bricolage como fuente base del sistema.
export const display = localFont({
  src: [
    { path: '../assets/fonts/inter/Inter-latin.woff2', weight: '400', style: 'normal' },
    { path: '../assets/fonts/inter/Inter-latin.woff2', weight: '500', style: 'normal' },
    { path: '../assets/fonts/inter/Inter-latin.woff2', weight: '600', style: 'normal' },
    { path: '../assets/fonts/inter/Inter-latin.woff2', weight: '700', style: 'normal' },
  ],
  declarations: [
    {
      prop: 'unicode-range',
      value:
        'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
    },
  ],
  display: 'swap',
  variable: '--font-inter',
  adjustFontFallback: 'Arial',
  fallback: ['system-ui', '-apple-system', 'Arial', 'sans-serif'],
});

// Editorial serif — Playfair Display para hero, section heads y claims.
// Weights 500-800 para lograr presencia dramática que Instrument Serif no daba.
export const serif = localFont({
  src: [
    { path: '../assets/fonts/playfair-display/PlayfairDisplay-latin.woff2', weight: '500', style: 'normal' },
    { path: '../assets/fonts/playfair-display/PlayfairDisplay-latin.woff2', weight: '700', style: 'normal' },
    { path: '../assets/fonts/playfair-display/PlayfairDisplay-latin.woff2', weight: '800', style: 'normal' },
    { path: '../assets/fonts/playfair-display/PlayfairDisplay-Italic-latin.woff2', weight: '500', style: 'italic' },
    { path: '../assets/fonts/playfair-display/PlayfairDisplay-Italic-latin.woff2', weight: '700', style: 'italic' },
    { path: '../assets/fonts/playfair-display/PlayfairDisplay-Italic-latin.woff2', weight: '800', style: 'italic' },
  ],
  declarations: [
    {
      prop: 'unicode-range',
      value:
        'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
    },
  ],
  display: 'swap',
  variable: '--font-playfair',
  adjustFontFallback: 'Times New Roman',
  fallback: ['Georgia', 'Times New Roman', 'serif'],
});

export const mono = localFont({
  src: [
    { path: '../assets/fonts/jetbrains-mono/JetBrainsMono-latin.woff2', weight: '400', style: 'normal' },
    { path: '../assets/fonts/jetbrains-mono/JetBrainsMono-latin.woff2', weight: '500', style: 'normal' },
  ],
  declarations: [
    {
      prop: 'unicode-range',
      value:
        'U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD',
    },
  ],
  display: 'swap',
  variable: '--font-jetbrains',
  adjustFontFallback: 'Arial',
  fallback: ['ui-monospace', 'monospace'],
});
