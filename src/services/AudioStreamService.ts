import Sound from 'react-native-sound';
import { RadioStation } from '../types';

class AudioStreamService {
    private sound: Sound | null = null;
    private currentStation: RadioStation | null = null;
    private isPlaying: boolean = false;

    constructor() {
        // Enable playback in silence mode
        Sound.setCategory('Playback');
    }

    async play(station: RadioStation) {
        try {
            // Stop current playback if any
            if (this.sound) {
                this.sound.stop();
                this.sound.release();
            }

            this.currentStation = station;

            // Create new sound instance
            this.sound = new Sound(station.streamUrl, '', error => {
                if (error) {
                    console.error('Failed to load sound:', error);
                    return;
                }

                // Play the sound
                this.sound?.play(success => {
                    if (!success) {
                        console.error('Playback failed');
                    }
                });
            });

            this.isPlaying = true;
            return true;
        } catch (error) {
            console.error('Failed to play audio:', error);
            throw error;
        }
    }

    pause() {
        if (this.sound && this.isPlaying) {
            this.sound.pause();
            this.isPlaying = false;
        }
    }

    resume() {
        if (this.sound && !this.isPlaying) {
            this.sound.play();
            this.isPlaying = true;
        }
    }

    stop() {
        if (this.sound) {
            this.sound.stop();
            this.sound.release();
            this.sound = null;
            this.currentStation = null;
            this.isPlaying = false;
        }
    }

    setVolume(volume: number) {
        if (this.sound) {
            this.sound.setVolume(Math.max(0, Math.min(1, volume)));
        }
    }

    getCurrentStation(): RadioStation | null {
        return this.currentStation;
    }

    getIsPlaying(): boolean {
        return this.isPlaying;
    }
}

export default new AudioStreamService();
