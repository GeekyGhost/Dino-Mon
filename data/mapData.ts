import { MapCollection, TileType } from '../types';

const MAP_WIDTH = 50;
const MAP_HEIGHT = 50;

// Helper to create a filled rectangle
const fillRect = (map: TileType[][], type: TileType, x: number, y: number, w: number, h: number) => {
  for (let i = y; i < y + h; i++) {
    for (let j = x; j < x + w; j++) {
      if (i >= 0 && i < map.length && j >= 0 && j < map[0].length) {
        map[i][j] = type;
      }
    }
  }
};

const createWorldMap = (): MapCollection['world'] => {
  const map: TileType[][] = Array.from({ length: MAP_HEIGHT }, () => Array(MAP_WIDTH).fill('grass'));

  fillRect(map, 'water', 0, 0, 5, MAP_HEIGHT);
  fillRect(map, 'water', MAP_WIDTH - 5, 0, 5, MAP_HEIGHT);
  fillRect(map, 'water', 0, 0, MAP_WIDTH, 5);
  fillRect(map, 'water', 0, MAP_HEIGHT - 5, MAP_WIDTH, 5);

  const cities: Record<string, { x: number; y: number; w: number; h: number, type: TileType }> = {
    earth: { x: 10, y: 10, w: 5, h: 5, type: 'city_earth' },
    fire: { x: 35, y: 10, w: 5, h: 5, type: 'city_fire' },
    water: { x: 22, y: 22, w: 6, h: 6, type: 'city_water' },
    wind: { x: 10, y: 35, w: 5, h: 5, type: 'city_wind' },
    lightning: { x: 35, y: 35, w: 5, h: 5, type: 'city_lightning' },
    ice: { x: 40, y: 25, w: 5, h: 5, type: 'city_ice' },
  };

  Object.values(cities).forEach(c => fillRect(map, c.type, c.x, c.y, c.w, c.h));

  fillRect(map, 'path', 12, 15, 12, 2);
  fillRect(map, 'path', 24, 12, 2, 10);
  fillRect(map, 'path', 28, 24, 10, 2);
  fillRect(map, 'path', 37, 15, 2, 10);
  fillRect(map, 'path', 12, 30, 2, 5);
  fillRect(map, 'path', 12, 30, 14, 2);
  fillRect(map, 'path', 26, 28, 2, 10);
  fillRect(map, 'path', 28, 37, 7, 2);
  
  return {
    tiles: map,
    npcs: [],
    transitions: [
      { position: { x: 12, y: 10 }, targetMap: 'city_earth', targetPosition: { x: 4, y: 8 } },
      { position: { x: 24, y: 22 }, targetMap: 'city_water', targetPosition: { x: 5, y: 8 } },
    ]
  };
};

const createCityMap = (width: number, height: number, groundType: TileType, exitPos: {x: number, y: number}): TileType[][] => {
    const map: TileType[][] = Array.from({ length: height }, () => Array(width).fill(groundType));
    fillRect(map, 'impassable', 0, 0, width, 1);
    fillRect(map, 'impassable', 0, height - 1, width, 1);
    fillRect(map, 'impassable', 0, 0, 1, height);
    fillRect(map, 'impassable', width - 1, 0, 1, height);
    map[exitPos.y][exitPos.x] = 'exit';
    return map;
}

export const maps: MapCollection = {
  world: createWorldMap(),
  city_earth: {
    tiles: createCityMap(10, 10, 'path', {x: 4, y: 9}),
    npcs: [{ id: 'earth_greg', name: 'Greg', position: { x: 4, y: 4 }, dialogue: ["Welcome to Terra Town!", "It's a solid place to live."], type: 'dialogue' }],
    transitions: [{ position: { x: 4, y: 9 }, targetMap: 'world', targetPosition: { x: 12, y: 10 } }]
  },
  city_water: {
    tiles: createCityMap(12, 10, 'path', {x: 5, y: 9}),
    npcs: [{
        id: 'water_sally',
        name: 'Sally',
        position: { x: 8, y: 4 },
        dialogue: ["Welcome to my shop!", "Need to pacify some Dinos? I've got just the thing."],
        type: 'shop',
        shopItems: [{ id: 'pacifiers', name: 'Pacifier', price: 20 }]
    }],
    transitions: [{ position: { x: 5, y: 9 }, targetMap: 'world', targetPosition: { x: 24, y: 22 } }]
  },
  // Add other cities here...
  city_fire: { tiles: createCityMap(10, 10, 'path', {x: 5, y: 9}), npcs: [], transitions: [{ position: { x: 5, y: 9 }, targetMap: 'world', targetPosition: { x: 37, y: 10 } }] },
  city_wind: { tiles: createCityMap(10, 10, 'path', {x: 5, y: 9}), npcs: [], transitions: [{ position: { x: 5, y: 9 }, targetMap: 'world', targetPosition: { x: 12, y: 35 } }] },
  city_lightning: { tiles: createCityMap(10, 10, 'path', {x: 5, y: 9}), npcs: [], transitions: [{ position: { x: 5, y: 9 }, targetMap: 'world', targetPosition: { x: 37, y: 35 } }] },
  city_ice: { tiles: createCityMap(10, 10, 'path', {x: 5, y: 9}), npcs: [], transitions: [{ position: { x: 5, y: 9 }, targetMap: 'world', targetPosition: { x: 42, y: 25 } }] },
};
