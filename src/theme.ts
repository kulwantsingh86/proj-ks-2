import {loadFont as load_od} from '@remotion/google-fonts/NotoSansOriya';
import {loadFont as load_kl} from '@remotion/google-fonts/NotoSansMalayalam';
import {loadFont as load_wb} from '@remotion/google-fonts/NotoSansBengali';
import {loadFont as load_ap} from '@remotion/google-fonts/NotoSansTelugu';
import {loadFont} from '@remotion/google-fonts/Mukta';
import {loadFont as loadGurmukhi} from '@remotion/google-fonts/MuktaMahee';
import {loadFont as loadGujarati} from '@remotion/google-fonts/MuktaVaani';
import {loadFont as loadKannada} from '@remotion/google-fonts/NotoSansKannada';
import {loadFont as loadTamil} from '@remotion/google-fonts/NotoSansTamil';

// Mukta (Hindi/Devanagari) with its sister font Mukta Mahee (Punjabi/Gurmukhi) as fallback,
// so the same components render both languages.
const hindi = loadFont('normal', {weights: ['400', '600', '800'], subsets: ['devanagari', 'latin']});
const punjabi = loadGurmukhi('normal', {weights: ['400', '600', '800'], subsets: ['gurmukhi']});
// Mukta Vaani (Gujarati script) for the Gujarat edition.
const gujarati = loadGujarati('normal', {weights: ['400', '600', '800'], subsets: ['gujarati']});
// Noto Sans Kannada for the Karnataka edition.
const kannada = loadKannada('normal', {weights: ['400', '600', '800'], subsets: ['kannada']});
// Noto Sans Tamil for the Tamil Nadu edition.
const tamil = loadTamil('normal', {weights: ['400', '600', '800'], subsets: ['tamil']});

const f_ap = load_ap('normal', {weights: ['400', '600', '800'], subsets: ['telugu']});
const f_wb = load_wb('normal', {weights: ['400', '600', '800'], subsets: ['bengali']});
const f_kl = load_kl('normal', {weights: ['400', '600', '800'], subsets: ['malayalam']});
const f_od = load_od('normal', {weights: ['400', '600', '800'], subsets: ['oriya']});
export const FONT = `${hindi.fontFamily}, ${punjabi.fontFamily}, ${gujarati.fontFamily}, ${kannada.fontFamily}, ${tamil.fontFamily}, ${f_ap.fontFamily}, ${f_wb.fontFamily}, ${f_kl.fontFamily}, ${f_od.fontFamily}`;

// My Patwari brand palette (from logo-mark.svg)
export const C = {
  navy: '#003366',
  deep: '#001a33',
  ink: '#00264d',
  blue: '#00509e',
  sky: '#4f9be8',
  amber: '#b45309',
  gold: '#f2b84b',
  cream: '#FBF8F2',
  muted: 'rgba(251,248,242,0.72)',
  faint: 'rgba(251,248,242,0.14)',
};

export const W = 1080;
export const H = 1920;
export const FPS = 30;
