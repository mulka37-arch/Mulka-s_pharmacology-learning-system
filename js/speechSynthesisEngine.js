class SpeechSynthesisEngine {

    speakDrug(drug) {

        if (!window.speechSynthesis) {
            alert('Speech synthesis not supported');
            return;
        }

        const speech =
            new SpeechSynthesisUtterance();

        speech.text = `
            ${drug.Drug_Name}.
            ${drug.Subclass}.
            Mechanism:
            ${drug.Mechanism_Category_Tags}.
            Pharmacological action:
            ${drug.Pharmacological_Group}.
        `;

        speech.rate = 0.9;
        speech.pitch = 1;

        window.speechSynthesis.speak(speech);
    }
}

const speechSynthesisEngine =
    new SpeechSynthesisEngine();