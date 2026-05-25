class MemoryAnalytics {
    constructor() {
        this.statistics = JSON.parse(localStorage.getItem('memoryStatistics')) || {};
    }

    initializeDrug(drugId) {
        if (!this.statistics[drugId]) {
            this.statistics[drugId] = {
                repetitions: 0,
                failures: 0,
                mastery: 0,
                retentionScore: 0,
                reviewHistory: []
            };
        }
    }

    updateStats(drugId, quality) {
        this.initializeDrug(drugId);

        const stat = this.statistics[drugId];

        stat.repetitions += 1;

        if (quality < 3) {
            stat.failures += 1;
        }

        stat.mastery = Math.min(100, stat.repetitions * 10);
        stat.retentionScore = Math.max(0, (quality / 5) * 100);

        stat.reviewHistory.push({
            quality,
            reviewedAt: new Date().toISOString()
        });

        localStorage.setItem('memoryStatistics', JSON.stringify(this.statistics));
    }

    getWeakTopics() {
        return Object.entries(this.statistics)
            .filter(([_, stat]) => stat.retentionScore < 50)
            .map(([drugId]) => drugId);
    }
}

const memoryAnalytics = new MemoryAnalytics();