import { SoundEffect, MusicTheme } from '../types';

let audioContext: AudioContext | null = null;
let musicSource: { stop: () => void } | null = null;
let sfxGainNode: GainNode | null = null;
let musicGainNode: GainNode | null = null;
let masterGainNode: GainNode | null = null;

export const initializeAudio = () => {
    if (!audioContext) {
        audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        masterGainNode = audioContext.createGain();
        masterGainNode.connect(audioContext.destination);

        sfxGainNode = audioContext.createGain();
        sfxGainNode.connect(masterGainNode);

        musicGainNode = audioContext.createGain();
        musicGainNode.connect(masterGainNode);
    }
    return audioContext;
};

export const setMasterVolume = (volume: number) => {
    if (masterGainNode) masterGainNode.gain.setValueAtTime(volume, audioContext!.currentTime);
};
export const setMusicVolume = (volume: number) => {
    if (musicGainNode) musicGainNode.gain.setValueAtTime(volume, audioContext!.currentTime);
};
export const setSfxVolume = (volume: number) => {
    if (sfxGainNode) sfxGainNode.gain.setValueAtTime(volume, audioContext!.currentTime);
};

const playTone = (freq: number, duration: number, type: OscillatorType = 'sine', gain = 1) => {
    const ctx = initializeAudio();
    if (!ctx || !sfxGainNode) return;

    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(freq, ctx.currentTime);
    gainNode.gain.setValueAtTime(gain, ctx.currentTime);

    oscillator.connect(gainNode);
    gainNode.connect(sfxGainNode);

    oscillator.start(ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + duration);
    oscillator.stop(ctx.currentTime + duration);
};

const playNoise = (duration: number, gain = 0.5) => {
    const ctx = initializeAudio();
    if (!ctx || !sfxGainNode) return;
    const bufferSize = ctx.sampleRate * duration;
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const output = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
    }

    const noiseSource = ctx.createBufferSource();
    noiseSource.buffer = buffer;
    const gainNode = ctx.createGain();
    gainNode.gain.setValueAtTime(gain, ctx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.00001, ctx.currentTime + duration);

    noiseSource.connect(gainNode);
    gainNode.connect(sfxGainNode);
    noiseSource.start();
};

export const playSoundEffect = (effect: SoundEffect) => {
    switch (effect) {
        case 'step': playTone(100, 0.05, 'square', 0.5); break;
        case 'uiConfirm': playTone(440, 0.1, 'sine'); break;
        case 'uiClose': playTone(220, 0.1, 'sine'); break;
        case 'buyItem': playTone(660, 0.05, 'triangle'); setTimeout(() => playTone(880, 0.1, 'triangle'), 50); break;
        case 'encounter': playTone(100, 0.2, 'sawtooth'); setTimeout(() => playTone(200, 0.3, 'sawtooth'), 200); break;
        case 'attack': playNoise(0.15, 0.3); break;
        case 'impact': playNoise(0.2, 0.8); break;
        case 'effective': playTone(1200, 0.2, 'square'); break;
        case 'ineffective': playTone(150, 0.2, 'square'); break;
        case 'faint': playTone(200, 0.8, 'sawtooth'); break;
        case 'victory':
            playTone(523.25, 0.1); setTimeout(() => playTone(659.25, 0.1), 100);
            setTimeout(() => playTone(783.99, 0.1), 200); setTimeout(() => playTone(1046.50, 0.2), 300);
            break;
        case 'captureSuccess': playTone(1046.50, 0.5, 'triangle'); break;
        case 'captureFail': playTone(130.81, 0.5, 'sawtooth'); break;
    }
};

export const stopMusic = () => {
    if (musicSource) {
        musicSource.stop();
        musicSource = null;
    }
};

const createLooper = (ctx: AudioContext, notes: { note: number, duration: number, delay: number }[], loopDuration: number) => {
    let loopTime = 0;
    const sources: OscillatorNode[] = [];

    const scheduler = () => {
        while (loopTime < ctx.currentTime + 0.1) {
             notes.forEach(noteInfo => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.connect(gain);
                gain.connect(musicGainNode!);

                osc.frequency.setValueAtTime(noteInfo.note, loopTime + noteInfo.delay);
                gain.gain.setValueAtTime(0.8, loopTime + noteInfo.delay);
                gain.gain.exponentialRampToValueAtTime(0.0001, loopTime + noteInfo.delay + noteInfo.duration);

                osc.start(loopTime + noteInfo.delay);
                osc.stop(loopTime + noteInfo.delay + noteInfo.duration);
                sources.push(osc);
            });
            loopTime += loopDuration;
        }
    };
    
    const intervalId = setInterval(scheduler, 50);
    
    return {
        stop: () => {
            clearInterval(intervalId);
            sources.forEach(source => source.stop());
        }
    };
};

export const playMusic = (theme: MusicTheme) => {
    stopMusic();
    const ctx = initializeAudio();
    if (!ctx || !musicGainNode) return;

    if (theme === 'overworld') {
        const notes = [
            { note: 261, duration: 0.4, delay: 0 },   // C4
            { note: 329, duration: 0.4, delay: 0.5 }, // E4
            { note: 392, duration: 0.4, delay: 1 },   // G4
            { note: 329, duration: 0.4, delay: 1.5 }, // E4
        ];
        musicSource = createLooper(ctx, notes, 2);
    } else if (theme === 'battle') {
         const notes = [
            { note: 130, duration: 0.15, delay: 0 },     // C3
            { note: 130, duration: 0.15, delay: 0.25 },  // C3
            { note: 146, duration: 0.15, delay: 0.75 },  // D3
            { note: 130, duration: 0.15, delay: 1.25 },   // C3
        ];
        musicSource = createLooper(ctx, notes, 2);
    }
};