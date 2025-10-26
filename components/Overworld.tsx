import React, { useEffect, useMemo, useRef, useCallback } from 'react';
import { PlayerState, DinomonBase, MapDefinition, TileType, SpriteDirection, NPC } from '../types';
import { TILE_SIZE, MAP_VIEW_WIDTH, MAP_VIEW_HEIGHT, ENCOUNTER_CHANCE } from '../constants';
import { dinomonData } from '../data/dinomonData';
import { useKeyPress } from '../hooks/useKeyPress';
import { maps } from '../data/mapData';
import { playSoundEffect } from '../game/soundManager';

interface OverworldProps {
  playerState: PlayerState;
  setPlayerState: React.Dispatch<React.SetStateAction<PlayerState | null>>;
  onEncounter: (wildDinomon: DinomonBase) => void;
  onTransition: (targetMap: string, targetPosition: { x: number; y: number }) => void;
  onInteract: (npc: NPC) => void;
  isUIActive: boolean;
}

const TILE_STYLES: Record<string, string> = {
  grass: 'bg-green-600 bg-[radial-gradient(#16a34a_1px,transparent_1px)] [background-size:10px_10px]',
  path: 'bg-[#a16207] bg-[linear-gradient(45deg,#854d0e_25%,transparent_25%),linear-gradient(-45deg,#854d0e_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#854d0e_75%),linear-gradient(-45deg,transparent_75%,#854d0e_75%)] [background-size:20px_20px]',
  water: 'water-animation',
  impassable: 'bg-gray-900',
  exit: 'bg-yellow-200 animate-pulse',
  city_earth: 'bg-orange-800 border-2 border-orange-900',
  city_fire: 'bg-red-800 border-2 border-red-900',
  city_wind: 'bg-gray-400 border-2 border-gray-500',
  city_water: 'bg-cyan-700 border-2 border-cyan-800',
  city_lightning: 'bg-yellow-400 border-2 border-yellow-500',
  city_ice: 'bg-blue-200 border-2 border-blue-300',
};

const PlayerSprite: React.FC<{ direction: SpriteDirection }> = ({ direction }) => {
    const directionIndicator = () => {
        switch (direction) {
            case 'up': return <div className="absolute top-0 left-1/4 w-1/2 h-1/4 bg-black opacity-70 rounded-sm"></div>;
            case 'down': return <div className="absolute bottom-0 left-1/4 w-1/2 h-1/4 bg-black opacity-70 rounded-sm"></div>;
            case 'left': return <div className="absolute top-1/4 left-0 w-1/4 h-1/2 bg-black opacity-70 rounded-sm"></div>;
            case 'right': return <div className="absolute top-1/4 right-0 w-1/4 h-1/2 bg-black opacity-70 rounded-sm"></div>;
        }
    }
    return (
        <div className="relative w-full h-full">
            <div className="absolute bottom-0 w-full bg-red-600 rounded-t-lg" style={{ height: '80%' }}></div>
            <div className="absolute top-0 w-1/2 h-1/2 bg-yellow-300 rounded-full" style={{ left: '25%' }}></div>
            {directionIndicator()}
        </div>
    );
};

const NPCSprite: React.FC<{ npc: NPC }> = ({ npc }) => (
    <div className="relative w-full h-full bg-blue-500 rounded-t-full">
        <div className="absolute top-1/4 w-1/4 h-1/4 bg-white rounded-full left-1/4"></div>
        <div className="absolute top-1/4 w-1/4 h-1/4 bg-white rounded-full right-1/4"></div>
    </div>
);


const Overworld: React.FC<OverworldProps> = ({ playerState, setPlayerState, onEncounter, onTransition, onInteract, isUIActive }) => {
  const keyPressed = useKeyPress();
  const moveTimeoutRef = useRef<number | null>(null);
  const mapData = maps[playerState.mapId];

  const cameraPosition = useMemo(() => {
    const mapWidth = mapData.tiles[0].length;
    const mapHeight = mapData.tiles.length;
    const x = Math.max(0, Math.min(mapWidth - MAP_VIEW_WIDTH, playerState.position.x - Math.floor(MAP_VIEW_WIDTH / 2)));
    const y = Math.max(0, Math.min(mapHeight - MAP_VIEW_HEIGHT, playerState.position.y - Math.floor(MAP_VIEW_HEIGHT / 2)));
    return { x, y };
  }, [playerState.position, mapData]);

  const handleInteraction = useCallback(() => {
    const { x, y } = playerState.position;
    const dir = playerState.direction;
    const targetPos = { x, y };
    if (dir === 'up') targetPos.y--;
    if (dir === 'down') targetPos.y++;
    if (dir === 'left') targetPos.x--;
    if (dir === 'right') targetPos.x++;

    const npc = mapData.npcs.find(n => n.position.x === targetPos.x && n.position.y === targetPos.y);
    if (npc) {
        onInteract(npc);
    }
  }, [playerState, mapData.npcs, onInteract]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter' && !isUIActive) {
        handleInteraction();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleInteraction, isUIActive]);
  
  useEffect(() => {
    if (isUIActive || !keyPressed || moveTimeoutRef.current) return;

    moveTimeoutRef.current = window.setTimeout(() => {
        setPlayerState(prev => {
            if (!prev) return null;

            const newPos = { ...prev.position };
            let newDir = prev.direction;

            if (keyPressed === 'ArrowUp') { newPos.y--; newDir = 'up'; }
            if (keyPressed === 'ArrowDown') { newPos.y++; newDir = 'down'; }
            if (keyPressed === 'ArrowLeft') { newPos.x--; newDir = 'left'; }
            if (keyPressed === 'ArrowRight') { newPos.x++; newDir = 'right'; }

            const mapWidth = mapData.tiles[0].length;
            const mapHeight = mapData.tiles.length;
            if (newPos.x < 0 || newPos.x >= mapWidth || newPos.y < 0 || newPos.y >= mapHeight) {
                return { ...prev, direction: newDir };
            }

            const targetTile = mapData.tiles[newPos.y][newPos.x];
            if (['water', 'impassable'].includes(targetTile) || mapData.npcs.some(n => n.position.x === newPos.x && n.position.y === newPos.y)) {
                return { ...prev, direction: newDir };
            }
            
            playSoundEffect('step');

            const transition = mapData.transitions.find(t => t.position.x === newPos.x && t.position.y === newPos.y);
            if (transition) {
                onTransition(transition.targetMap, transition.targetPosition);
                return prev; // Let App handle the state update
            }

            if (targetTile === 'grass' && Math.random() < ENCOUNTER_CHANCE) {
                const possibleEncounters = Object.values(dinomonData);
                const wildDinomon = possibleEncounters[Math.floor(Math.random() * possibleEncounters.length)];
                onEncounter(wildDinomon);
            }

            return { ...prev, position: newPos, direction: newDir };
        });
        moveTimeoutRef.current = null;
    }, 120);

  }, [keyPressed, setPlayerState, onEncounter, mapData, onTransition, isUIActive]);

  return (
    <div className="relative bg-black" style={{ width: MAP_VIEW_WIDTH * TILE_SIZE, height: MAP_VIEW_HEIGHT * TILE_SIZE, outline: "4px solid #fff" }}>
      <div className="absolute top-0 left-0" style={{ transform: `translate(-${cameraPosition.x * TILE_SIZE}px, -${cameraPosition.y * TILE_SIZE}px)` }}>
        {mapData.tiles.map((row, y) => (
          <div key={y} className="flex">
            {row.map((tile, x) => (
              <div
                key={`${x}-${y}`}
                className={`flex items-center justify-center ${TILE_STYLES[tile] || 'bg-black'}`}
                style={{ width: TILE_SIZE, height: TILE_SIZE }}
              />
            ))}
          </div>
        ))}
        {/* NPCs */}
        {mapData.npcs.map(npc => (
             <div key={npc.id} className="absolute" style={{ left: npc.position.x * TILE_SIZE, top: npc.position.y * TILE_SIZE, width: TILE_SIZE, height: TILE_SIZE }}>
                <NPCSprite npc={npc} />
             </div>
        ))}
        {/* Player */}
        <div className="absolute transition-all duration-100" style={{ left: playerState.position.x * TILE_SIZE, top: playerState.position.y * TILE_SIZE, width: TILE_SIZE, height: TILE_SIZE }}>
            <PlayerSprite direction={playerState.direction} />
        </div>
      </div>
      <div className="absolute bottom-1 right-1 bg-black bg-opacity-70 p-1 text-xs rounded">
        {playerState.mapId} | X:{playerState.position.x}, Y:{playerState.position.y}
      </div>
    </div>
  );
};

export default Overworld;