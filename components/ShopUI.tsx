import React from 'react';
import { NPC, PlayerState, ShopItem } from '../types';
import { playSoundEffect } from '../game/soundManager';

interface ShopUIProps {
    npc: NPC;
    playerState: PlayerState;
    setPlayerState: React.Dispatch<React.SetStateAction<PlayerState | null>>;
    onClose: () => void;
}

const ShopUI: React.FC<ShopUIProps> = ({ npc, playerState, setPlayerState, onClose }) => {
    
    const handleBuy = (item: ShopItem) => {
        if (playerState.money >= item.price) {
            playSoundEffect('buyItem');
            setPlayerState(prev => {
                if (!prev) return null;
                return {
                    ...prev,
                    money: prev.money - item.price,
                    items: {
                        ...prev.items,
                        [item.id]: prev.items[item.id] + 1,
                    }
                }
            })
        }
    };
    
    const handleClose = () => {
        playSoundEffect('uiClose');
        onClose();
    }

    return (
        <div className="absolute inset-0 bg-black bg-opacity-70 flex items-center justify-center z-20">
            <div className="w-3/4 max-w-lg bg-gray-800 border-4 border-white p-4 text-white rounded-lg">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-3xl text-yellow-400">{npc.name}'s Shop</h2>
                    <button onClick={handleClose} className="text-2xl text-red-500 hover:text-red-400">&times;</button>
                </div>
                <div className="mb-4 p-2 bg-black bg-opacity-40 rounded">
                    Your Money: <span className="text-green-400">${playerState.money}</span>
                </div>
                <ul>
                    {npc.shopItems?.map(item => {
                        const canAfford = playerState.money >= item.price;
                        return (
                            <li key={item.id} className="flex justify-between items-center p-2 bg-gray-700 rounded mb-2">
                                <div>
                                    <p className="text-xl">{item.name}</p>
                                    <p className="text-sm text-gray-400">Owned: {playerState.items[item.id]}</p>
                                </div>
                                <button
                                    onClick={() => handleBuy(item)}
                                    disabled={!canAfford}
                                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded disabled:bg-gray-500 disabled:cursor-not-allowed"
                                >
                                    Buy (${item.price})
                                </button>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </div>
    );
};

export default ShopUI;