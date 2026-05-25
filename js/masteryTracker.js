class MasteryTracker {
    calculateOverallMastery() {
        const stats = Object.values(memoryAnalytics.statistics);

        if (!stats.length) return 0;

        const total = stats.reduce((sum, stat) => sum + stat.mastery, 0);

        return Math.round(total / stats.length);
    }

    getMasteredDrugs() {
        return Object.entries(memoryAnalytics.statistics)
            .filter(([_, stat]) => stat.mastery >= 80)
            .length;
    }
}

const masteryTracker = new MasteryTracker();