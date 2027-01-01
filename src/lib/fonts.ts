import { Golos_Text, Montserrat } from 'next/font/google';

// next/font скачивает шрифты на этапе сборки и раздаёт их с собственного
// домена. display: 'swap' — текст виден сразу системным шрифтом.

// Заголовки и субтитры: жирный широкий гротеск с кириллицей, как в роликах.
const montserrat = Montserrat({
  weight: ['800', '900'],
  subsets: ['latin', 'cyrillic'],
  variable: '--font-montserrat',
  display: 'swap',
});

const golos = Golos_Text({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-golos',
  display: 'swap',
});

export const fontVariables = `${montserrat.variable} ${golos.variable}`;
