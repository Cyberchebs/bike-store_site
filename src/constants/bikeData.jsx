import BmxModel from '../3dcomponents/Bmx2';
import MountainModel from '../3dcomponents/Mountain_bike';
import TrackModel from '../3dcomponents/Samoilov_track_bicycle';
import RoadsterModel from '../3dcomponents/Bicycleroadster';
import bmxpic from '../assets/images/bmx.png';
import mountainpic from '../assets/images/mountainbike.png';
import trackpic from '../assets/images/trackline.png';
import roadsterpic from '../assets/images/roadster.png';


export const MODELS = [
  {
    index: 'RD-01',
    name: 'The Roadster',
    desc: 'Endurance road geometry, carbon layup, disc brakes. Built for long days and fast finishes.',
    price: 'from $2,400',
    model:  <RoadsterModel/>,
    image: roadsterpic
  },
  {
    index: 'GV-02',
    name: 'The Mountain Bike',
    desc: 'Gravel-ready clearance, relaxed stack, room for racks. Built to leave the pavement.',
    price: 'from $2,650',
    model:  <MountainModel/>,
    image: mountainpic
  },
  {
    index: 'TR-03',
    name: 'The Trackline',
    desc: 'Fixed gear, aggressive geometry, single-minded focus on speed. Built for the velodrome and the street.',
    price: 'from $1,980',
    model:  <TrackModel/>,
    image: trackpic
  },
  {
     index: 'TR-07',
    name: 'The BMX',
    desc: 'you know what this bike is!!,TRICKS, FLIPS, JUMPS and maybe CHICKS.',
    price: 'from $1,000',
    model:  <BmxModel/>,
    image: bmxpic
  }
];

export const GEOMETRY_ROWS = [
  { size: '52cm', reach: '378mm', stack: '538mm', angle: '74.0°' },
  { size: '54cm', reach: '384mm', stack: '552mm', angle: '73.5°' },
  { size: '56cm', reach: '390mm', stack: '567mm', angle: '73.0°' },
  { size: '58cm', reach: '396mm', stack: '583mm', angle: '72.5°' },
];

export const SWATCHES = [
  { name: 'Signal Red', hex: '#E6402C' },
  { name: 'Ink Black', hex: '#14140F' },
  { name: 'Steel Gray', hex: '#8A8D91' },
  { name: 'Porcelain White', hex: '#F7F7F5' },
];
