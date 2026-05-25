class VisualMapEngine {
    generateSystemMap(systemName) {
        return drugsDatabase.filter(drug =>
            drug.Main_Class === systemName
        );
    }

    generateMechanismMap(mechanism) {
        return drugsDatabase.filter(drug =>
            drug.Mechanism_Category_Tags === mechanism
        );
    }

    buildMindMapData(systemName) {
        const systemDrugs = this.generateSystemMap(systemName);

        return {
            system: systemName,
            drugs: systemDrugs.map(drug => ({
                name: drug.Drug_Name,
                subclass: drug.Subclass,
                action: drug.Pharmacological_Group
            }))
        };
    }
}

const visualMapEngine = new VisualMapEngine();