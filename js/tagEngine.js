class TagEngine {

    generateTags(drug) {

        let tags = [];

        if (drug.Exam_Importance === 'High') {
            tags.push('#HighYield');
        }

        if (drug.Main_Class === 'Cardiovascular Drugs') {
            tags.push('#Cardiology');
        }

        if (
            drug.Subclass &&
            drug.Subclass.includes('Antibiotic')
        ) {
            tags.push('#Antibiotic');
        }

        return tags;
    }
}

const tagEngine = new TagEngine();