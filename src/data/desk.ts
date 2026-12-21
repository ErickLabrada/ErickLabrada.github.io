import type { ImageMetadata } from 'astro';
import steeple from '../assets/darkroom/steeple.jpg';
import tower from '../assets/darkroom/tower.jpg';
import plumeria from '../assets/darkroom/plumeria.jpg';
import bougainvillea from '../assets/darkroom/bougainvillea.jpg';
// Hand-edited content for the desk widgets. Change these as life changes.
import type { Lang } from '../i18n/ui';
type Text = Record<Lang, string>;

/** Bookshelf. Last book = currently reading. Height in px (90-130). */
export const books: { title: Text; author: string; color: string; height: number; current?: boolean; spine?: Text }[] = [
  { title: { en: 'The Stranger', es: 'El extranjero' }, author: 'Albert Camus', color: '#7a2e2e', height: 112 },
  { title: { en: 'Metamorphosis', es: 'La metamorfosis' }, author: 'Franz Kafka', color: '#3d6b4f', height: 100 },
  { title: { en: 'White Nights', es: 'Noches blancas' }, author: 'Fyodor Dostoevsky', color: '#2e4a7a', height: 106 },
  { title: { en: 'The Wings', es: 'Las alas' }, author: 'Yi Sang', color: '#6b4a8a', height: 96 },
  { title: { en: 'The Death of Ivan Ilyich', es: 'La muerte de Iván Ilich' }, author: 'Leo Tolstoy', spine: { en: 'Ivan Ilyich', es: 'Iván Ilich' }, color: '#2e6b6b', height: 128 },
  { title: { en: 'Siddhartha', es: 'Siddhartha' }, author: 'Hermann Hesse', color: '#8a6a2e', height: 120, current: true },
];

/**
 * Upcoming sky events, in date order. Times are approximate peaks (Mexico City time).
 * Add more as they pass; the widget shows the first one still in the future.
 */
export const skyEvents: { name: Text; at: string; note: Text }[] = [
  { name: { en: 'Quadrantid meteor shower', es: 'Lluvia de Cuadrántidas' }, at: '2027-01-04T03:00:00-06:00', note: { en: 'peak night · best before dawn', es: 'noche pico · mejor antes del amanecer' } },
  { name: { en: 'Lyrid meteor shower', es: 'Lluvia de Líridas' }, at: '2027-04-23T03:00:00-06:00', note: { en: 'peak night · best before dawn', es: 'noche pico · mejor antes del amanecer' } },
  { name: { en: 'Total solar eclipse', es: 'Eclipse solar total' }, at: '2027-08-02T04:00:00-06:00', note: { en: 'path crosses north Africa and Spain', es: 'la franja cruza el norte de África y España' } },
  { name: { en: 'Perseid meteor shower', es: 'Lluvia de Perseidas' }, at: '2027-08-13T03:00:00-06:00', note: { en: 'peak night · the big summer one', es: 'noche pico · la gran lluvia de verano' } },
  { name: { en: 'Geminid meteor shower', es: 'Lluvia de Gemínidas' }, at: '2027-12-14T02:00:00-06:00', note: { en: 'peak night · the best of the year', es: 'noche pico · la mejor del año' } },
];

/** Erick's picks for the music widget: SoundCloud album/playlist ("set") links. */
/** The first record is the one on the turntable when the page loads.
 * `start`: optional track title (or part of it) to cue instead of the set's first track. */
export const records: { title: string; artist: string; url: string; sleeve: string; start?: string }[] = [
  { title: 'New Life Will Grow', artist: 'Stereosity', url: 'https://soundcloud.com/stereosity/sets/new-life-will-grow', sleeve: '#4fe09c' },
  { title: 'And go nowhere', artist: 'Egoism', url: 'https://soundcloud.com/egoismband/sets/and-go-nowhere-1', sleeve: '#2764f0', start: 'getting older' },
  { title: 'Why would I watch', artist: 'Hot Mulligan', url: 'https://soundcloud.com/hotmulligan/sets/why-would-i-watch-1', sleeve: '#967fb0', start: 'And I smoke' },
  { title: 'TTNG on Audiotree Live', artist: 'TTNG', url: 'https://soundcloud.com/ttngofficial/sets/ttng-on-audiotree-live', sleeve: '#29eb909c', start: 'sit still' },
  { title: 'demon daze', artist: 'sports.', url: 'https://soundcloud.com/realsportsboys/sets/demondaze', sleeve: '#6297e7' },
  { title: 'Mass of the Fermenting Dregs', artist: 'Mass of the Fermenting Dregs', url: 'https://soundcloud.com/mass-of-the-fermenting-dregs/sets/mass-of-the-fermenting-dregs-3', sleeve: '#ff4f3f', start: 'endroll' },
];

/** Darkroom widget: Erick's photos (square crops). One is picked at random per visit; click for the next. */
export const photos: { src: ImageMetadata; alt: Text }[] = [
  { src: steeple, alt: { en: 'A church steeple seen through the branches of a flowering flame tree', es: 'Un campanario visto entre las ramas de un tabachín en flor' } },
  { src: tower, alt: { en: 'A power tower and dark shrubs under a cloudy blue evening sky', es: 'Una torre eléctrica y arbustos oscuros bajo un cielo azul nublado al anochecer' } },
  { src: plumeria, alt: { en: 'A plumeria silhouette and power lines against a pink sunset', es: 'La silueta de una plumeria y cables de luz contra un atardecer rosa' } },
  { src: bougainvillea, alt: { en: 'Orange and pink bougainvillea in front of a white house with a tiled roof', es: 'Bugambilias naranjas y rosas frente a una casa blanca con techo de teja' } },
];
