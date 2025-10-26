
export type Element = 'Earth' | 'Fire' | 'Wind' | 'Water' | 'Lightning' | 'Ice' | 'Normal';

export type SpriteDirection = 'down' | 'up' | 'left' | 'right';

export interface Move {
  name: string;
  power: number;
  element: Element;
}

export interface DinomonStatBlock {
  hp: number;
  attack: number;
  defense: number;
  speed: number;
}

export interface DinomonBase {
  id: string;
  name: string;
  element: Element;
  description: string;
  baseStats: DinomonStatBlock;
  moves: Move[];
  generationPrompt: string;
}

export interface DinomonInstance extends DinomonBase {
  instanceId: string;
  currentHp: number;
  maxHp: number;
  level: number;
  generatedImageBase64?: string;
}

export interface PlayerItems {
  pacifiers: number;
}

export interface PlayerState {
  position: { x: number; y: number };
  direction: SpriteDirection;
  party: DinomonInstance[];
  captured: Set<string>;
  items: PlayerItems;
  money: number;
  amberCoins: number;
  volume: {
    master: number;
    music: number;
    sfx: number;
  };
  mapId: string;
}

export interface ShopItem {
  id: 'pacifiers';
  name: 'Pacifier';
  price: number;
}

export interface NPC {
  id: string;
  name: string;
  position: { x: number; y: number };
  dialogue: string[];
  type: 'dialogue' | 'shop';
  shopItems?: ShopItem[];
}

export interface MapTransition {
  position: { x: number; y: number };
  targetMap: string;
  targetPosition: { x: number; y: number };
}

export type GameState =
  | { type: 'start' }
  | { type: 'overworld' }
  | { type: 'battle'; wildDinomon: DinomonInstance }
  | { type: 'dialogue'; npc: NPC }
  | { type: 'shop'; npc: NPC }
  | { type: 'main_menu' }
  | { type: 'settings' }
  | { type: 'party_screen' };

export type TileType = 'grass' | 'path' | 'water' | 'impassable' | 'exit' | string;

export interface MapDefinition {
    tiles: TileType[][];
    npcs: NPC[];
    transitions: MapTransition[];
}

export type MapCollection = Record<string, MapDefinition>;

export type SoundEffect =
  | 'step'
  | 'uiConfirm'
  | 'uiClose'
  | 'buyItem'
  | 'encounter'
  | 'attack'
  | 'impact'
  | 'effective'
  | 'ineffective'
  | 'faint'
  | 'victory'
  | 'captureSuccess'
  | 'captureFail';

export type MusicTheme = 'overworld' | 'battle';