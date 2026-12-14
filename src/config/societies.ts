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

/** Strip logos are trimmed white artwork exported at one height, twice the desktop display size. */
export const STRIP_LOGO_HEIGHT_PX = 72;

const stripLogo = (name: string, src: string, width: number): SocietyLogo => ({
  name,
  src,
  width,
  height: STRIP_LOGO_HEIGHT_PX,
});

export const STRIP_SOCIETIES: readonly SocietyLogo[] = [
  stripLogo('AACIMH', aacimh, 58),
  stripLogo('ABRAMUS', abramus, 69),
  stripLogo('ACAM', acam, 72),
  stripLogo('ACDAM', acdam, 158),
  stripLogo('ACUM', acum, 73),
  stripLogo('ADDAF', addaf, 50),
  stripLogo('AEI-GUATEMALA', aeiGuatemala, 79),
  stripLogo('AGADU', agadu, 66),
  stripLogo('AKKA-LAA', akkaLaa, 202),
  stripLogo('AKM', akm, 330),
  stripLogo('ALBAUTOR', albautor, 358),
  stripLogo('AMAR', amar, 220),
];
