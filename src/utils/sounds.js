// Sistema de Sons do Windows 98
class SoundManager {
  constructor() {
    this.sounds = {};
    this.enabled = true;
    this.volume = 0.5;
    this.initSounds();
  }

  initSounds() {
    // Criar sons usando Web Audio API (simulando sons do Windows 98)
    this.sounds = {
      // Som de clique do botão
      click: this.createTone(800, 0.1, 'square'),
      
      // Som de erro
      error: this.createTone(200, 0.3, 'sawtooth'),
      
      // Som de sucesso
      success: this.createTone(1000, 0.2, 'sine'),
      
      // Som de notificação
      notification: this.createTone(600, 0.15, 'triangle'),
      
      // Som de janela abrindo
      windowOpen: this.createTone(400, 0.2, 'sine'),
      
      // Som de janela fechando
      windowClose: this.createTone(300, 0.2, 'sine'),
      
      // Som de minimizar
      minimize: this.createTone(500, 0.1, 'square'),
      
      // Som de maximizar
      maximize: this.createTone(700, 0.1, 'square'),
      
      // Som de arrastar
      drag: this.createTone(200, 0.05, 'sine'),
      
      // Som de salvar
      save: this.createTone(800, 0.3, 'triangle'),
      
      // Som de excluir
      delete: this.createTone(150, 0.4, 'sawtooth'),
      
      // Som de login
      login: this.createTone(1000, 0.5, 'sine'),
      
      // Som de logout
      logout: this.createTone(200, 0.5, 'sine')
    };
  }

  createTone(frequency, duration, type = 'sine') {
    return () => {
      if (!this.enabled) return;
      
      try {
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
        oscillator.type = type;
        
        gainNode.gain.setValueAtTime(0, audioContext.currentTime);
        gainNode.gain.linearRampToValueAtTime(this.volume, audioContext.currentTime + 0.01);
        gainNode.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + duration);
      } catch (error) {
        console.log('Audio não suportado:', error);
      }
    };
  }

  play(soundName) {
    if (this.sounds[soundName]) {
      this.sounds[soundName]();
    }
  }

  setVolume(volume) {
    this.volume = Math.max(0, Math.min(1, volume));
  }

  setEnabled(enabled) {
    this.enabled = enabled;
  }

  // Sons específicos do sistema
  playClick() { this.play('click'); }
  playError() { this.play('error'); }
  playSuccess() { this.play('success'); }
  playNotification() { this.play('notification'); }
  playWindowOpen() { this.play('windowOpen'); }
  playWindowClose() { this.play('windowClose'); }
  playMinimize() { this.play('minimize'); }
  playMaximize() { this.play('maximize'); }
  playDrag() { this.play('drag'); }
  playSave() { this.play('save'); }
  playDelete() { this.play('delete'); }
  playLogin() { this.play('login'); }
  playLogout() { this.play('logout'); }
}

// Instância global do gerenciador de sons
const soundManager = new SoundManager();

export default soundManager;
