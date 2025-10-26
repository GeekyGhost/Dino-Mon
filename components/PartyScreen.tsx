import React, { useState } from 'react';
import { PlayerState, DinomonInstance } from '../types';
import DinomonSprite from './DinomonSprite';
import { IMAGE_GENERATION_COST } from '../constants';

interface PartyScreenProps {
    playerState: PlayerState;
    setPlayerState: React.Dispatch<React.SetStateAction<PlayerState | null>>;
    onClose: () => void;
}

const PartyScreen: React.FC<PartyScreenProps> = ({ playerState, setPlayerState, onClose }) => {
    const [selectedDinomon, setSelectedDinomon] = useState<DinomonInstance>(playerState.party[0]);

    return (
        <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center z-30">
            <div className="w-[800px] h-[600px] bg-gray-800 border-4 border-white p-4 text-white rounded-lg flex">
                {/* Left Panel: Party List */}
                <div className="w-1/3 border-r-2 border-gray-500 pr-4">
                    <h2 className="text-2xl text-yellow-400 mb-2">Your Party</h2>
                    <p className="mb-4 text-lg text-amber-400">Amber Coins: {playerState.amberCoins}</p>
                    {playerState.party.map(d => (
                        <button
                            key={d.instanceId}
                            onClick={() => setSelectedDinomon(d)}
                            className={`w-full text-left p-2 mb-2 rounded ${selectedDinomon.instanceId === d.instanceId ? 'bg-blue-800' : 'bg-gray-700 hover:bg-gray-600'}`}
                        >
                            <p className="font-bold">{d.name} <span className="text-yellow-300">Lv.{d.level}</span></p>
                            <p>HP: {d.currentHp}/{d.maxHp}</p>
                        </button>
                    ))}
                </div>

                {/* Right Panel: Dino Details */}
                <div className="w-2/3 pl-4 flex flex-col">
                    <div className="flex-grow flex items-center justify-around">
                        <div className="w-64 h-64">
                             <DinomonSprite dinomon={selectedDinomon} />
                        </div>
                        <div className="text-lg">
                            <h3 className="text-3xl font-bold mb-2">{selectedDinomon.name}</h3>
                            <p>Level: {selectedDinomon.level}</p>
                            <p>HP: {selectedDinomon.currentHp} / {selectedDinomon.maxHp}</p>
                            <p>Element: {selectedDinomon.element}</p>
                            <p>Attack: {selectedDinomon.baseStats.attack}</p>
                            <p>Defense: {selectedDinomon.baseStats.defense}</p>
                            <p>Speed: {selectedDinomon.baseStats.speed}</p>
                        </div>
                    </div>
                    <div className="h-1/4 pt-4 flex items-center justify-center">
                        <div className="w-full h-16 text-xl bg-gray-600 rounded flex items-center justify-center text-gray-400">
                           Image Generation Temporarily Disabled
                        </div>
                    </div>
                </div>

                <button onClick={onClose} className="absolute top-2 right-4 text-3xl text-red-500 hover:text-red-400">&times;</button>
            </div>
        </div>
    );
};

export default PartyScreen;