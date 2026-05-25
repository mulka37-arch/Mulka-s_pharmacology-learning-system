class WeakTopicEngine {
    constructor() {
        this.weakTopics = [];
    }

    analyzeWeaknesses() {
        const weakDrugIds = memoryAnalytics.getWeakTopics();

        this.weakTopics = drugsDatabase.filter(drug =>
            weakDrugIds.includes(drug.Drug_ID)
        );

        return this.weakTopics;
    }

    prioritizeWeakTopics() {
        return this.weakTopics.sort((a, b) => {
            const aStat = memoryAnalytics.statistics[a.Drug_ID];
            const bStat = memoryAnalytics.statistics[b.Drug_ID];

            return aStat.retentionScore - bStat.retentionScore;
        });
    }
}

const weakTopicEngine = new WeakTopicEngine();