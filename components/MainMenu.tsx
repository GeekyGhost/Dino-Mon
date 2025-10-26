import React from 'react';
import { GameState } from '../types';

interface MainMenuProps {
    setGameState: React.Dispatch<React.SetStateAction<GameState>>;
}

const MainMenu: React.FC<MainMenuProps> = ({ setGameState }) => {
    return (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-30">
            <div className="bg-gray-800 border-4 border-white rounded-lg p-8 w-64 text-center">
                <h2 className="text-3xl mb-6 text-yellow-400">Menu</h2>
                <button
                    className="w-full text-xl bg-blue-600 hover:bg-blue-500 rounded p-2 mb-3"
                    onClick={() => setGameState({ type: 'party_screen' })}
                >
                    Party
                </button>
                <button
                    className="w-full text-xl bg-blue-600 hover:bg-blue-500 rounded p-2 mb-3"
                    onClick={() => setGameState({ type: 'settings' })}
                >
                    Settings
                </button>
                <button
                    className="w-full text-xl bg-green-600 hover:bg-green-500 rounded p-2 mt-4"
                    onClick={() => setGameState({ type: 'overworld' })}
                >
                    Resume
                </button>
            </div>
        </div>
    );
};

export default MainMenu;
