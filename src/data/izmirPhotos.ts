// Photos for the İzmir trip page. Full size: 2000px webp, thumbnails: 800px webp.
// Metadata (EXIF/GPS) is stripped from every file.
import full01 from '../pictures/travel/izmir/izmir-01.webp';
import thumb01 from '../pictures/travel/izmir/izmir-01-thumb.webp';
import full02 from '../pictures/travel/izmir/izmir-02.webp';
import thumb02 from '../pictures/travel/izmir/izmir-02-thumb.webp';
import full03 from '../pictures/travel/izmir/izmir-03.webp';
import thumb03 from '../pictures/travel/izmir/izmir-03-thumb.webp';
import full04 from '../pictures/travel/izmir/izmir-04.webp';
import thumb04 from '../pictures/travel/izmir/izmir-04-thumb.webp';
import full05 from '../pictures/travel/izmir/izmir-05.webp';
import thumb05 from '../pictures/travel/izmir/izmir-05-thumb.webp';
import full06 from '../pictures/travel/izmir/izmir-06.webp';
import thumb06 from '../pictures/travel/izmir/izmir-06-thumb.webp';
import full07 from '../pictures/travel/izmir/izmir-07.webp';
import thumb07 from '../pictures/travel/izmir/izmir-07-thumb.webp';
import full08 from '../pictures/travel/izmir/izmir-08.webp';
import thumb08 from '../pictures/travel/izmir/izmir-08-thumb.webp';
import full09 from '../pictures/travel/izmir/izmir-09.webp';
import thumb09 from '../pictures/travel/izmir/izmir-09-thumb.webp';
import full10 from '../pictures/travel/izmir/izmir-10.webp';
import thumb10 from '../pictures/travel/izmir/izmir-10-thumb.webp';
import full11 from '../pictures/travel/izmir/izmir-11.webp';
import thumb11 from '../pictures/travel/izmir/izmir-11-thumb.webp';
import full12 from '../pictures/travel/izmir/izmir-12.webp';
import thumb12 from '../pictures/travel/izmir/izmir-12-thumb.webp';
import full13 from '../pictures/travel/izmir/izmir-13.webp';
import thumb13 from '../pictures/travel/izmir/izmir-13-thumb.webp';
import full14 from '../pictures/travel/izmir/izmir-14.webp';
import thumb14 from '../pictures/travel/izmir/izmir-14-thumb.webp';
import full15 from '../pictures/travel/izmir/izmir-15.webp';
import thumb15 from '../pictures/travel/izmir/izmir-15-thumb.webp';

export interface TripPhoto { full: string; thumb: string; width: number; height: number; thumbWidth: number; thumbHeight: number; }

const izmirPhotos: TripPhoto[] = [
  { full: full01, thumb: thumb01, width: 1500, height: 2000, thumbWidth: 600, thumbHeight: 800 },
  { full: full02, thumb: thumb02, width: 2000, height: 1333, thumbWidth: 800, thumbHeight: 533 },
  { full: full03, thumb: thumb03, width: 2000, height: 1333, thumbWidth: 800, thumbHeight: 533 },
  { full: full04, thumb: thumb04, width: 2000, height: 1333, thumbWidth: 800, thumbHeight: 533 },
  { full: full05, thumb: thumb05, width: 2000, height: 1333, thumbWidth: 800, thumbHeight: 533 },
  { full: full06, thumb: thumb06, width: 2000, height: 1333, thumbWidth: 800, thumbHeight: 533 },
  { full: full07, thumb: thumb07, width: 1500, height: 2000, thumbWidth: 600, thumbHeight: 800 },
  { full: full08, thumb: thumb08, width: 1500, height: 2000, thumbWidth: 600, thumbHeight: 800 },
  { full: full09, thumb: thumb09, width: 1500, height: 2000, thumbWidth: 600, thumbHeight: 800 },
  { full: full10, thumb: thumb10, width: 1125, height: 2000, thumbWidth: 450, thumbHeight: 800 },
  { full: full11, thumb: thumb11, width: 2000, height: 1333, thumbWidth: 800, thumbHeight: 533 },
  { full: full12, thumb: thumb12, width: 1333, height: 2000, thumbWidth: 533, thumbHeight: 800 },
  { full: full13, thumb: thumb13, width: 2000, height: 1333, thumbWidth: 800, thumbHeight: 533 },
  { full: full14, thumb: thumb14, width: 2000, height: 1333, thumbWidth: 800, thumbHeight: 533 },
  { full: full15, thumb: thumb15, width: 2000, height: 1333, thumbWidth: 800, thumbHeight: 533 },
];

export default izmirPhotos;
