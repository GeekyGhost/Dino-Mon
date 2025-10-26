import React from 'react';
import { DinomonInstance, Element } from '../types';

interface DinomonSpriteProps {
    dinomon: DinomonInstance;
}

const getSpriteForElement = (element: Element): React.ReactNode => {
    switch (element) {
        case 'Fire':
            return (
                <div className="relative w-full h-full">
                    <div className="absolute inset-0 bg-red-600 rounded-full blur-xl"></div>
                    <div className="absolute inset-2 bg-orange-500 rounded-full blur-lg"></div>
                    <div className="absolute inset-4 bg-yellow-400 rounded-full"></div>
                </div>
            );
        case 'Water':
            return (
                <div className="relative w-full h-full">
                    <div className="absolute w-full h-2/3 bg-blue-500 bottom-0 rounded-t-full opacity-90"></div>
                    <div className="absolute w-2/3 h-1/2 bg-cyan-400 top-0 left-1/2 -translate-x-1/2 rounded-b-full opacity-80"></div>
                </div>
            );
        case 'Earth':
            return (
                <div className="relative w-full h-full bg-orange-900 rounded-lg -rotate-12">
                     <div className="absolute w-1/2 h-1/2 bg-yellow-800 top-1/4 left-1/4 rounded-md rotate-45"></div>
                </div>
            );
        case 'Wind':
             return (
                <div className="relative w-full h-full opacity-80">
                    <div className="absolute w-full h-1/4 bg-gray-300 top-1/3 rounded-full blur-sm"></div>
                    <div className="absolute w-3/4 h-1/3 bg-white top-1/2 left-1/2 -translate-x-1/2 rounded-full blur-md"></div>
                </div>
            );
        case 'Lightning':
             return (
                <div className="relative w-full h-full">
                    <div className="absolute w-1/2 h-full bg-yellow-400 left-1/4" style={{ clipPath: 'polygon(50% 0, 100% 100%, 0 100%)' }}></div>
                    <div className="absolute w-full h-1/2 bg-yellow-300 top-1/4" style={{ clipPath: 'polygon(0 50%, 100% 0, 100% 100%)' }}></div>
                </div>
            );
        case 'Ice':
            return (
                <div className="relative w-full h-full bg-cyan-200 border-4 border-white" style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
                </div>
            );
        default:
            return <div className="w-full h-full bg-gray-500 rounded-md"></div>;
    }
}

const DinomonSprite: React.FC<DinomonSpriteProps> = ({ dinomon }) => {
    if (dinomon.generatedImageBase64) {
        return (
            <img
                src={`data:image/png;base64,${dinomon.generatedImageBase64}`}
                alt={dinomon.name}
                className="w-full h-full object-contain"
            />
        );
    }
    
    return (
        <div className="w-full h-full flex items-center justify-center p-4">
            {getSpriteForElement(dinomon.element)}
        </div>
    );
};

export default DinomonSprite;