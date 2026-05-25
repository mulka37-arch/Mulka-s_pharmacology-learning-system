class VoiceRecall {
    constructor() {
        this.recognition = null;

        if ('webkitSpeechRecognition' in window) {
            this.recognition = new webkitSpeechRecognition();
            this.recognition.continuous = false;
            this.recognition.lang = 'en-US';
        }
    }

    startListening(callback) {
        if (!this.recognition) {
            alert('Speech recognition not supported in this browser');
            return;
        }

        this.recognition.start();

        this.recognition.onresult = event => {
            const transcript = event.results[0][0].transcript;
            callback(transcript);
        };
    }
}

const voiceRecall = new VoiceRecall();