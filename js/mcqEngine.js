class MCQEngine {
    generateMechanismQuestion(drug) {
        return {
            question: `What is the mechanism of action of ${drug.Drug_Name}?`,
            answer: drug.Mechanism_Category_Tags
        };
    }

    generateActionQuestion(drug) {
        return {
            question: `What is the pharmacological action of ${drug.Drug_Name}?`,
            answer: drug.Pharmacological_Group
        };
    }
}