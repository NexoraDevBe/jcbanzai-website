export const Belt = {
  UNKNOWN: '',
  WHITE: 'white',
  YELLOW: 'yellow',
  ORANGE: 'orange',
  GREEN: 'green',
  BLUE: 'blue',
  BROWN: 'brown',
  BLACK: 'black',
} as const;

export type Belt = (typeof Belt)[keyof typeof Belt];

export const BeltLabel = {
  [Belt.UNKNOWN]: 'Onbekend',
  [Belt.WHITE]: 'Wit',
  [Belt.YELLOW]: 'Geel',
  [Belt.ORANGE]: 'Oranje',
  [Belt.GREEN]: 'Groen',
  [Belt.BLUE]: 'Blauw',
  [Belt.BROWN]: 'Bruin',
  [Belt.BLACK]: 'Zwart',
} as const;

export const Category = {
  PROTOCOL: 'protocol',
  FALL: 'val',
  THROW: 'worp',
  HOLD: 'houtgreep',
  CHOKE: 'wurging',
  JOINT_LOCK: 'klem',
  KATA: 'kata',
} as const;

export type Category = (typeof Category)[keyof typeof Category];

export const CategoryLabel = {
  [Category.PROTOCOL]: 'protocol',
  [Category.FALL]: 'val',
  [Category.THROW]: 'worp',
  [Category.HOLD]: 'houtgreep',
  [Category.CHOKE]: 'wurging',
  [Category.JOINT_LOCK]: 'klem',
  [Category.KATA]: 'kata',
} as const;
