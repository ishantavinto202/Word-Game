import { createAudioPlayer, type AudioPlayer } from 'expo-audio';

type SoundId = 'keypress' | 'submit' | 'invalid' | 'victory' | 'defeat';

const SOUND_SOURCES: Record<SoundId, number> = {
  keypress: require('../assets/audio/keypress.wav'),
  submit: require('../assets/audio/submit.wav'),
  invalid: require('../assets/audio/invalid.wav'),
  victory: require('../assets/audio/note3.wav'),
  defeat: require('../assets/audio/defeat.wav'),
};

class AudioService {
  private players: Partial<Record<SoundId, AudioPlayer>> = {};
  private soundEnabled = true;
  private preloaded = false;

  setSoundEnabled(enabled: boolean): void {
    this.soundEnabled = enabled;
  }

  async preload(): Promise<void> {
    if (this.preloaded) return;

    const entries = Object.entries(SOUND_SOURCES) as [SoundId, number][];
    for (const [id, source] of entries) {
      const player = createAudioPlayer(source);
      this.players[id] = player;
    }

    this.preloaded = true;
  }

  play(id: SoundId): void {
    if (!this.soundEnabled || !this.preloaded) return;
    const player = this.players[id];
    if (!player) return;

    try {
      player.seekTo(0);
      player.play();
    } catch {
      // Audio playback is non-critical
    }
  }

  async playVictorySequence(): Promise<void> {
    if (!this.soundEnabled) return;
    this.play('victory');
  }
}

export const audioService = new AudioService();
