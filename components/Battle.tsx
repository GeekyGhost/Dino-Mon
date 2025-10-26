import React, { useState, useEffect, useCallback } from 'react';
import { DinomonInstance, PlayerItems, Move } from '../types';
import { calculateDamage } from '../game/battleLogic';
import { playSoundEffect } from '../game/soundManager';
import CaptureMinigame from './CaptureMinigame';
import DinomonSprite from './DinomonSprite';

interface BattleProps {
  playerParty: DinomonInstance[];
  wildDinomon: DinomonInstance;
  playerItems: PlayerItems;
  setPlayerItems: (items: PlayerItems) => void;
  onBattleEnd: (outcome: 'win' | 'flee' | 'captured' | 'defeat', rewards: { money: number; amberCoins: number; }, updatedParty: DinomonInstance[], capturedDinomon?: DinomonInstance) => void;
}

type BattleState = 'intro' | 'player_turn' | 'player_attack' | 'enemy_attack' | 'capture_minigame' | 'outro' | 'player_faint';

const HealthBar: React.FC<{ current: number, max: number, name: string, level: number }> = ({ current, max, name, level }) => {
    const percentage = (current / max) * 100;
    return (
        <div className="bg-gray-900 bg-opacity-70 p-2 rounded-lg border-2 border-white w-64">
            <div className="flex justify-between items-baseline mb-1">
                <p className="text-xl font-bold">{name}</p>
                <p className="text-lg text-yellow-400">Lv.{level}</p>
            </div>
            <div className="w-full bg-gray-700 border-2 border-gray-500 h-5 rounded-sm overflow-hidden">
                <div className={`h-full transition-all duration-500 ${percentage > 50 ? 'bg-green-500' : percentage > 20 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${percentage}%` }}></div>
            </div>
            <p className="text-right text-sm mt-1">{current}/{max}</p>
        </div>
    );
};

const Battle: React.FC<BattleProps> = ({ playerParty, wildDinomon, playerItems, setPlayerItems, onBattleEnd }) => {
  const [party, setParty] = useState(playerParty);
  const [activePlayerDinomon, setActivePlayerDinomon] = useState(party.find(d => d.currentHp > 0) || party[0]);
  const [activeWildDinomon, setActiveWildDinomon] = useState(wildDinomon);
  const [battleState, setBattleState] = useState<BattleState>('intro');
  const [message, setMessage] = useState('');

  const canAttemptCapture = (activeWildDinomon.currentHp / activeWildDinomon.maxHp) < 0.5 && playerItems.pacifiers > 0;

  useEffect(() => {
    playSoundEffect('encounter');
    setMessage(`A wild ${activeWildDinomon.name} appeared!`);
    const introTimeout1 = setTimeout(() => {
      setMessage(`Go, ${activePlayerDinomon.name}!`);
      const introTimeout2 = setTimeout(() => setBattleState('player_turn'), 1500);
      return () => clearTimeout(introTimeout2);
    }, 1500);
    return () => clearTimeout(introTimeout1);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  
  const handleFainting = useCallback(() => {
    const nextDinomon = party.find(d => d.instanceId !== activePlayerDinomon.instanceId && d.currentHp > 0);
    if (nextDinomon) {
        setMessage(`Come back, ${activePlayerDinomon.name}! Go, ${nextDinomon.name}!`);
        setActivePlayerDinomon(nextDinomon);
        setTimeout(() => setBattleState('player_turn'), 2000);
    } else {
        setMessage('Your entire party has fainted!');
        setTimeout(() => onBattleEnd('defeat', { money: 0, amberCoins: 0 }, party), 2000);
    }
  }, [activePlayerDinomon, party, onBattleEnd]);

  const handlePlayerAttack = useCallback((move: Move) => {
    setBattleState('player_attack');
    setMessage(`${activePlayerDinomon.name} used ${move.name}!`);
    playSoundEffect('attack');

    const { damage, effectivenessMessage } = calculateDamage(move, activePlayerDinomon, activeWildDinomon);
    
    setTimeout(() => {
        playSoundEffect('impact');
        if (effectivenessMessage) {
          setMessage(prev => `${prev} ${effectivenessMessage}`);
          if (effectivenessMessage.includes('super')) playSoundEffect('effective');
          if (effectivenessMessage.includes('not very')) playSoundEffect('ineffective');
        }
        const newWildHp = Math.max(0, activeWildDinomon.currentHp - damage);
        setActiveWildDinomon(prev => ({ ...prev, currentHp: newWildHp }));

        if (newWildHp <= 0) {
            playSoundEffect('faint');
            setMessage(`${activeWildDinomon.name} fainted! You win!`);
            setTimeout(() => {
                playSoundEffect('victory');
                const moneyEarned = Math.floor(Math.random() * 40) + 10;
                onBattleEnd('win', { money: moneyEarned, amberCoins: 1 }, party);
            }, 2000);
        } else {
            setTimeout(() => setBattleState('enemy_attack'), 1500);
        }
    }, 1000);
  }, [activePlayerDinomon, activeWildDinomon, party, onBattleEnd]);

  const handleEnemyAttack = useCallback(() => {
    const move = activeWildDinomon.moves[Math.floor(Math.random() * activeWildDinomon.moves.length)];
    setMessage(`Wild ${activeWildDinomon.name} used ${move.name}!`);
    playSoundEffect('attack');

    const { damage, effectivenessMessage } = calculateDamage(move, activeWildDinomon, activePlayerDinomon);

    setTimeout(() => {
      playSoundEffect('impact');
      if (effectivenessMessage) {
        setMessage(prev => `${prev} ${effectivenessMessage}`);
        if (effectivenessMessage.includes('super')) playSoundEffect('effective');
        if (effectivenessMessage.includes('not very')) playSoundEffect('ineffective');
      }

      const newPlayerHp = Math.max(0, activePlayerDinomon.currentHp - damage);
      const newParty = party.map(d => d.instanceId === activePlayerDinomon.instanceId ? { ...d, currentHp: newPlayerHp } : d)
      setParty(newParty);
      const updatedActiveDinomon = newParty.find(d => d.instanceId === activePlayerDinomon.instanceId);
      if(updatedActiveDinomon) setActivePlayerDinomon(updatedActiveDinomon);
      
      if (newPlayerHp <= 0) {
        playSoundEffect('faint');
        setMessage(`${activePlayerDinomon.name} fainted!`);
        setTimeout(() => setBattleState('player_faint'), 1500);
      } else {
        setTimeout(() => setBattleState('player_turn'), 1500);
      }
    }, 1000);
  }, [activePlayerDinomon, activeWildDinomon, party]);

  useEffect(() => {
    if (battleState === 'enemy_attack') {
      handleEnemyAttack();
    } else if (battleState === 'player_faint') {
      handleFainting();
    }
  }, [battleState, handleEnemyAttack, handleFainting]);

  const onCaptureAttempt = (success: boolean) => {
      setPlayerItems({...playerItems, pacifiers: playerItems.pacifiers - 1 });
      if (success) {
          playSoundEffect('captureSuccess');
          setMessage(`Gotcha! ${activeWildDinomon.name} was captured!`);
          setTimeout(() => onBattleEnd('captured', { money: 0, amberCoins: 0 }, party, activeWildDinomon), 2000);
      } else {
          playSoundEffect('captureFail');
          setMessage('Oh no! The Dino-mon broke free!');
          setTimeout(() => setBattleState('enemy_attack'), 1500);
      }
  }

  return (
    <div className="w-[800px] h-[600px] bg-gray-800 border-4 border-white text-white p-4 flex flex-col justify-between bg-[url('https://www.transparenttextures.com/patterns/rocky-wall.png')]">
        {/* Top Section - Dino Sprites & Health */}
        <div className="flex-grow flex flex-col justify-between p-8">
            <div className="flex justify-end items-start">
                 <HealthBar current={activeWildDinomon.currentHp} max={activeWildDinomon.maxHp} name={activeWildDinomon.name} level={activeWildDinomon.level}/>
                 <div className="w-48 h-48 sprite-idle">
                    <DinomonSprite dinomon={activeWildDinomon}/>
                 </div>
            </div>
             <div className="flex justify-start items-start">
                 <div className="w-48 h-48 sprite-idle -scale-x-100">
                    <DinomonSprite dinomon={activePlayerDinomon}/>
                 </div>
                 <HealthBar current={activePlayerDinomon.currentHp} max={activePlayerDinomon.maxHp} name={activePlayerDinomon.name} level={activePlayerDinomon.level}/>
            </div>
        </div>
        
        {battleState === 'capture_minigame' && (
            <div className="absolute inset-0 bg-black bg-opacity-75 flex items-center justify-center z-20">
                <CaptureMinigame wildDinomon={activeWildDinomon} onResult={onCaptureAttempt} />
            </div>
        )}

        {/* Bottom Section - Message & Actions */}
        <div className="h-1/3 border-4 border-white bg-gray-900 bg-opacity-80 p-2 flex rounded-lg">
            <div className="w-2/3 flex items-center justify-center">
                <p className="text-2xl text-center">{message}</p>
            </div>
            {battleState === 'player_turn' && (
                <div className="w-1/3 grid grid-cols-2 gap-2 text-xl">
                    <button className="bg-red-600 hover:bg-red-700 p-2 text-center rounded-md transform hover:scale-105" onClick={() => handlePlayerAttack(activePlayerDinomon.moves[0])}>FIGHT</button>
                    <button className="bg-blue-600 hover:bg-blue-700 p-2 text-center rounded-md transform hover:scale-105" onClick={() => onBattleEnd('flee', { money: 0, amberCoins: 0 }, party)}>FLEE</button>
                    <button className="bg-green-600 hover:bg-green-700 p-2 text-center rounded-md transform hover:scale-105 disabled:bg-gray-500 disabled:cursor-not-allowed" onClick={() => setBattleState('capture_minigame')} disabled={!canAttemptCapture}>PACIFY ({playerItems.pacifiers})</button>
                    <button className="bg-yellow-600 hover:bg-yellow-700 p-2 text-center rounded-md transform hover:scale-105 disabled:bg-gray-500" disabled>PARTY</button>
                </div>
            )}
        </div>
    </div>
  );
};

export default Battle;