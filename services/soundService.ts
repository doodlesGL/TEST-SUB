
const SOUND_URLS = {
  click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  success: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
  levelUp: 'https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3',
  achievement: 'https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3',
  start: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
  shutter: 'https://assets.mixkit.co/active_storage/sfx/544/544-preview.mp3'
};

class SoundService {
  private sounds: Map<string, HTMLAudioElement> = new Map();
  private enabled: boolean = true;

  constructor() {
    // Preload sounds
    if (typeof window !== 'undefined') {
      Object.entries(SOUND_URLS).forEach(([key, url]) => {
        const audio = new Audio(url);
        audio.preload = 'auto';
        this.sounds.set(key, audio);
      });
    }
  }

  toggleSound(enabled: boolean) {
    this.enabled = enabled;
  }

  play(key: keyof typeof SOUND_URLS) {
    if (!this.enabled) return;
    
    const audio = this.sounds.get(key);
    if (audio) {
      // Clone for overlapping sounds
      const playInstance = audio.cloneNode() as HTMLAudioElement;
      playInstance.volume = 0.4;
      playInstance.play().catch(e => console.debug('Audio play blocked by browser policy until interaction', e));
    }
  }
}

export const soundService = new SoundService();
