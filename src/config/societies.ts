import aacimh from '@/assets/societies/aacimh.webp';
import abramus from '@/assets/societies/abramus.webp';
import acam from '@/assets/societies/acam.webp';
import acdam from '@/assets/societies/acdam.webp';
import acum from '@/assets/societies/acum.webp';
import addaf from '@/assets/societies/addaf.webp';
import aeiGuatemala from '@/assets/societies/aei-guatemala.webp';
import agadu from '@/assets/societies/agadu.webp';
import akkaLaa from '@/assets/societies/akka-laa.webp';
import akm from '@/assets/societies/akm.webp';
import albautor from '@/assets/societies/albautor.webp';
import amar from '@/assets/societies/amar.webp';
import ascap from '@/assets/societies/ascap.webp';
import gema from '@/assets/societies/gema.webp';
import jasrac from '@/assets/societies/jasrac.webp';
import prs from '@/assets/societies/prs.webp';
import sacem from '@/assets/societies/sacem.webp';

export type SocietyLogo = {
  name: string;
  src: string;
  width: number;
  height: number;
};

export type HubNode =
  | { kind: 'society'; name: string; src: string; logoSize: number }
  | { kind: 'count'; label: string };

export type HubColumn = readonly [HubNode, HubNode, HubNode];

export const HUB_NODES: { left: HubColumn; right: HubColumn } = {
  left: [
    { kind: 'society', name: 'PRS for Music', src: prs, logoSize: 38 },
    { kind: 'society', name: 'GEMA', src: gema, logoSize: 37 },
    { kind: 'society', name: 'SACEM', src: sacem, logoSize: 50 },
  ],
  right: [
    { kind: 'society', name: 'ASCAP', src: ascap, logoSize: 56 },
    { kind: 'society', name: 'JASRAC', src: jasrac, logoSize: 56 },
    { kind: 'count', label: '200+' },
  ],
};

const square = (name: string, src: string): SocietyLogo => ({ name, src, width: 160, height: 160 });

export const STRIP_SOCIETIES: readonly SocietyLogo[] = [
  square('AACIMH', aacimh),
  square('ABRAMUS', abramus),
  square('ACAM', acam),
  square('ACDAM', acdam),
  square('ACUM', acum),
  square('ADDAF', addaf),
  square('AEI-GUATEMALA', aeiGuatemala),
  square('AGADU', agadu),
  { name: 'AKKA-LAA', src: akkaLaa, width: 155, height: 111 },
  { name: 'AKM', src: akm, width: 155, height: 151 },
  square('ALBAUTOR', albautor),
  square('AMAR', amar),
];
