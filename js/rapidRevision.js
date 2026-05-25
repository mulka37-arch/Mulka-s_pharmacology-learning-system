class RapidRevision {
    getHighYieldDrugs() {
        return drugsDatabase.filter(drug =>
            drug.Exam_Importance === 'High'
        );
    }

    generateRapidSession(limit = 20) {
        const drugs = this.getHighYieldDrugs();

        return drugs.slice(0, limit);
    }
}

const rapidRevision = new RapidRevision();