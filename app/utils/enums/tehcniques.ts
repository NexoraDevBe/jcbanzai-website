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

const Categories = {
  PROTOCOL: 'protocol',
  FALL: 'val',
  THROW: 'worp',
  HOLD: 'houtgreep',
  CHOKE: 'wurging',
  JOINT_LOCK: 'klem',
  KATA: 'kata',
};

export type Categories = (typeof Categories)[keyof typeof Categories];

export const CategoriesLabel = {
  [Categories.PROTOCOL]: 'protocol',
  [Categories.FALL]: 'val',
  [Categories.THROW]: 'worp',
  [Categories.HOLD]: 'houtgreep',
  [Categories.CHOKE]: 'wurging',
  [Categories.JOINT_LOCK]: 'klem',
  [Categories.KATA]: 'kata',
} as const;
