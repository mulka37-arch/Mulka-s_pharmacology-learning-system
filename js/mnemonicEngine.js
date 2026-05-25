class MnemonicEngine {
    generateMnemonic(drugs) {
        const initials = drugs.map(drug => drug.Drug_Name.charAt(0)).join('');

        return `Mnemonic Pattern: ${initials}`;
    }

    createSubclassMnemonic(subclass) {
        const subclassDrugs = drugsDatabase.filter(drug =>
            drug.Subclass === subclass
        );

        return this.generateMnemonic(subclassDrugs);
    }
}

const mnemonicEngine = new MnemonicEngine();