class AudioService {
    private ctx: AudioContext | null = null;

    private init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
    }

    public playBlip(freq: number = 440, type: OscillatorType = 'square', duration: number = 0.1) {
        this.init();
        if (!this.ctx) return;

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(freq * 0.5, this.ctx.currentTime + duration);

        gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);

        osc.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start();
        osc.stop(this.ctx.currentTime + duration);
    }

    public playMerge() {
        this.playBlip(660, 'sawtooth', 0.15);
        setTimeout(() => this.playBlip(880, 'square', 0.1), 50);
    }

    public playDrop() {
        this.playBlip(220, 'sine', 0.05);
    }

    public playGameOver() {
        this.playBlip(110, 'sawtooth', 0.5);
        setTimeout(() => this.playBlip(55, 'sawtooth', 0.5), 100);
    }
}

export const audioService = new AudioService();
