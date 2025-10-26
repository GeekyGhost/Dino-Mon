import React from 'react';
import { PlayerState } from '../types';

interface SettingsMenuProps {
    playerState: PlayerState;
    setPlayerState: React.Dispatch<React.SetStateAction<PlayerState | null>>;
    onClose: () => void;
}

const SettingsMenu: React.FC<SettingsMenuProps> = ({ playerState, setPlayerState, onClose }) => {
    
    const handleVolumeChange = (type: 'master' | 'music' | 'sfx', value: number) => {
        setPlayerState(prev => {
            if (!prev) return null;
            return {
                ...prev,
                volume: {
                    ...prev.volume,
                    [type]: value,
                }
            };
        });
    };
    
    return (
        <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center z-30">
            <div className="w-96 bg-gray-800 border-4 border-white p-6 text-white rounded-lg">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-3xl text-yellow-400">Settings</h2>
                    <button onClick={onClose} className="text-3xl text-red-500 hover:text-red-400">&times;</button>
                </div>
                
                <div className="mb-4">
                    <label className="block mb-1 text-lg">Master Volume</label>
                    <input
                        type="range" min="0" max="1" step="0.05"
                        value={playerState.volume.master}
                        onChange={(e) => handleVolumeChange('master', parseFloat(e.target.value))}
                        className="w-full"
                    />
                </div>
                <div className="mb-4">
                    <label className="block mb-1 text-lg">Music Volume</label>
                    <input
                        type="range" min="0" max="1" step="0.05"
                        value={playerState.volume.music}
                        onChange={(e) => handleVolumeChange('music', parseFloat(e.target.value))}
                        className="w-full"
                    />
                </div>
                <div className="mb-4">
                    <label className="block mb-1 text-lg">SFX Volume</label>
                    <input
                        type="range" min="0" max="1" step="0.05"
                        value={playerState.volume.sfx}
                        onChange={(e) => handleVolumeChange('sfx', parseFloat(e.target.value))}
                        className="w-full"
                    />
                </div>
            </div>
        </div>
    );
};

export default SettingsMenu;
