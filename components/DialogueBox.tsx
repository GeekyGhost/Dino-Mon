import React, { useState, useEffect } from 'react';
import { NPC } from '../types';
import { playSoundEffect } from '../game/soundManager';

interface DialogueBoxProps {
    npc: NPC;
    onClose: () => void;
}

const DialogueBox: React.FC<DialogueBoxProps> = ({ npc, onClose }) => {
    const [lineIndex, setLineIndex] = useState(0);

    useEffect(() => {
        const handleKeyPress = (event: KeyboardEvent) => {
            if (event.key === 'Enter') {
                playSoundEffect('uiConfirm');
                if (lineIndex < npc.dialogue.length - 1) {
                    setLineIndex(prev => prev + 1);
                } else {
                    onClose();
                }
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [lineIndex, npc.dialogue.length, onClose]);

    return (
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gray-900 bg-opacity-90 border-t-4 border-white p-4 text-white z-10">
            <h3 className="text-yellow-400 text-2xl mb-2">{npc.name}</h3>
            <p className="text-xl">{npc.dialogue[lineIndex]}</p>
            <div className="absolute bottom-2 right-4 text-sm animate-pulse">Press Enter...</div>
        </div>
    );
};

export default DialogueBox;