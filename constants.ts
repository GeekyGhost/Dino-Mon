import { Element } from './types';

export const TILE_SIZE = 32; // pixels
export const MAP_VIEW_WIDTH = 25; // tiles
export const MAP_VIEW_HEIGHT = 17; // tiles

export const ENCOUNTER_CHANCE = 0.15; // 15% chance on grass

export const PLAYER_START_X = 15;
export const PLAYER_START_Y = 15;
export const PLAYER_START_MAP = 'world';
export const INITIAL_PACIFIERS = 10;
export const INITIAL_MONEY = 50;
export const INITIAL_AMBER_COINS = 5;
export const IMAGE_GENERATION_COST = 5;

export const INITIAL_VOLUME = {
    master: 1,
    music: 0.3,
    sfx: 0.7,
};

export const ELEMENTAL_CHART: Record<Element, { strong: Element[], weak: Element[] }> = {
    Fire: { strong: ['Ice', 'Earth'], weak: ['Water'] },
    Water: { strong: ['Fire'], weak: ['Lightning'] },
    Ice: { strong: ['Wind'], weak: ['Fire'] },
    Wind: { strong: ['Earth'], weak: ['Ice'] },
    Earth: { strong: ['Lightning'], weak: ['Wind', 'Fire'] },
    Lightning: { strong: ['Water'], weak: ['Earth'] },
    Normal: { strong: [], weak: [] }
};

export const CAPTURE_MINIGAME_CONFIG = {
    EASY: { sequenceLength: 3, timeLimit: 5000 }, // For HP < 15%
    MEDIUM: { sequenceLength: 5, timeLimit: 4000 }, // For HP < 30%
    HARD: { sequenceLength: 7, timeLimit: 3000 }, // For HP < 50%
};