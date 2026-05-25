class AILearningEngine {
    constructor() {
        this.learningPatterns = JSON.parse(localStorage.getItem('learningPatterns')) || {};
    }

    analyzePerformance(drugId, quality) {
        if (!this.learningPatterns[drugId]) {
            this.learningPatterns[drugId] = {
                totalReviews: 0,
                averageScore: 0,
                predictedDifficulty: 'Normal'
            };
        }

        const pattern = this.learningPatterns[drugId];

        pattern.totalReviews += 1;

        pattern.averageScore = (
            (pattern.averageScore * (pattern.totalReviews - 1)) + quality
        ) / pattern.totalReviews;

        if (pattern.averageScore < 2.5) {
            pattern.predictedDifficulty = 'Hard';
        } else if (pattern.averageScore < 4) {
            pattern.predictedDifficulty = 'Moderate';
        } else {
            pattern.predictedDifficulty = 'Easy';
        }

        localStorage.setItem('learningPatterns', JSON.stringify(this.learningPatterns));
    }

    getPredictedWeakDrugs() {
        return Object.entries(this.learningPatterns)
            .filter(([_, pattern]) => pattern.predictedDifficulty === 'Hard')
            .map(([drugId]) => drugId);
    }
}

const aiLearningEngine = new AILearningEngine();