import React, { useState, useCallback, useEffect } from 'react';
import { GameState, PlayerState, DinomonInstance, DinomonBase, NPC } from './types';
import { dinomonData } from './data/dinomonData';
import { maps } from './data/mapData';
import { PLAYER_START_MAP, PLAYER_START_X, PLAYER_START_Y, INITIAL_PACIFIERS, INITIAL_MONEY, INITIAL_AMBER_COINS, INITIAL_VOLUME } from './constants';
import { initializeAudio, playMusic, stopMusic, setMasterVolume, setMusicVolume, setSfxVolume } from './game/soundManager';
import Overworld from './components/Overworld';
import Battle from './components/Battle';
import DialogueBox from './components/DialogueBox';
import ShopUI from './components/ShopUI';
import MainMenu from './components/MainMenu';
import SettingsMenu from './components/SettingsMenu';
import PartyScreen from './components/PartyScreen';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>({ type: 'start' });
  const [playerState, setPlayerState] = useState<PlayerState | null>(null);

  useEffect(() => {
    if (playerState?.volume) {
      setMasterVolume(playerState.volume.master);
      setMusicVolume(playerState.volume.music);
      setSfxVolume(playerState.volume.sfx);
    }
  }, [playerState?.volume]);
  
  useEffect(() => {
    switch (gameState.type) {
      case 'overworld':
      case 'dialogue':
      case 'shop':
      case 'main_menu':
      case 'settings':
      case 'party_screen':
        playMusic('overworld');
        break;
      case 'battle':
        playMusic('battle');
        break;
      default:
        stopMusic();
        break;
    }
  }, [gameState.type]);
  
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') {
            if (gameState.type === 'overworld') {
                setGameState({ type: 'main_menu' });
            } else if (['main_menu', 'settings', 'party_screen'].includes(gameState.type)) {
                setGameState({ type: 'overworld' });
            }
        }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState.type]);

  const createDinomonInstance = (base: DinomonBase, level: number): DinomonInstance => {
    const maxHp = base.baseStats.hp + level * 5;
    return { ...base, level, currentHp: maxHp, maxHp, instanceId: `${base.id}-${Date.now()}` };
  };

  const startGame = () => {
    initializeAudio();
    const starter = createDinomonInstance(dinomonData['Ankylo-rock'], 5);
    setPlayerState({
      position: { x: PLAYER_START_X, y: PLAYER_START_Y },
      direction: 'down',
      party: [starter],
      captured: new Set(['Ankylo-rock']),
      items: { pacifiers: INITIAL_PACIFIERS },
      money: INITIAL_MONEY,
      amberCoins: INITIAL_AMBER_COINS,
      volume: INITIAL_VOLUME,
      mapId: PLAYER_START_MAP,
    });
    setGameState({ type: 'overworld' });
  };

  const startBattle = useCallback((wildDinomon: DinomonBase) => {
    if (!playerState) return;
    const wildInstance = createDinomonInstance(wildDinomon, 5);
    setGameState({ type: 'battle', wildDinomon: wildInstance });
  }, [playerState]);

  const endBattle = useCallback((outcome: 'win' | 'flee' | 'captured' | 'defeat', rewards: { money: number; amberCoins: number; }, updatedParty: DinomonInstance[], capturedDinomon?: DinomonInstance) => {
    if (!playerState) return;
    
    const newParty = [...updatedParty];
    if (outcome === 'captured' && capturedDinomon && newParty.length < 6) newParty.push(capturedDinomon);
    
    setPlayerState(prev => prev ? ({
      ...prev,
      party: newParty,
      money: prev.money + rewards.money,
      amberCoins: prev.amberCoins + rewards.amberCoins,
      captured: outcome === 'captured' && capturedDinomon ? new Set(prev.captured).add(capturedDinomon.id) : prev.captured,
    }) : null);

    setGameState({ type: 'overworld' });
  }, [playerState]);
  
  const handleMapTransition = useCallback((targetMap: string, targetPosition: {x: number, y: number}) => {
     setPlayerState(prev => {
        if (!prev) return null;
        return { ...prev, mapId: targetMap, position: targetPosition }
     });
  }, []);

  const handleInteraction = useCallback((npc: NPC) => {
    if (npc.type === 'shop') {
      setGameState({ type: 'shop', npc });
    } else {
      setGameState({ type: 'dialogue', npc });
    }
  }, []);

  const renderOverlays = () => {
    if (!playerState) return null;
    switch (gameState.type) {
        case 'dialogue':
            return <DialogueBox npc={gameState.npc} onClose={() => setGameState({ type: 'overworld' })} />;
        case 'shop':
            return <ShopUI npc={gameState.npc} playerState={playerState} setPlayerState={setPlayerState} onClose={() => setGameState({ type: 'overworld' })} />;
        case 'main_menu':
            return <MainMenu setGameState={setGameState} />;
        case 'settings':
            return <SettingsMenu playerState={playerState} setPlayerState={setPlayerState} onClose={() => setGameState({ type: 'main_menu' })} />;
        case 'party_screen':
            return <PartyScreen playerState={playerState} setPlayerState={setPlayerState} onClose={() => setGameState({ type: 'main_menu' })} />;
        default:
            return null;
    }
  };

  const renderContent = () => {
    const isUIActive = gameState.type !== 'overworld';
    switch (gameState.type) {
      case 'start':
        return (
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-4 text-green-400" style={{ fontFamily: "'Press Start 2P', cursive" }}>DINO-MON</h1>
            <p className="text-lg mb-8 text-yellow-300">Echoes of Pangaea</p>
            <button
              onClick={startGame}
              className="px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-bold rounded-lg text-2xl shadow-lg transform hover:scale-105 transition-transform animate-pulse"
            >
              Begin Adventure
            </button>
          </div>
        );
      case 'overworld':
      case 'dialogue':
      case 'shop':
      case 'main_menu':
      case 'settings':
      case 'party_screen':
        if (!playerState) return null;
        return (
          <Overworld
            playerState={playerState}
            setPlayerState={setPlayerState}
            onEncounter={startBattle}
            onTransition={handleMapTransition}
            onInteract={handleInteraction}
            isUIActive={isUIActive}
          />
        );
       case 'battle':
        if (!playerState) return null;
        return (
          <Battle
            playerParty={playerState.party}
            wildDinomon={gameState.wildDinomon}
            onBattleEnd={endBattle}
            playerItems={playerState.items}
            setPlayerItems={(items) => setPlayerState(ps => ps ? {...ps, items} : null)}
          />
        );
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900" style={{ fontFamily: "'Press Start 2P', cursive" }}>
      <div className="relative">
          {renderContent()}
          {renderOverlays()}
      </div>
    </div>
  );
};

export default App;