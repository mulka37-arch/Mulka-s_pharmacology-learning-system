class SpacedRepetition {
    constructor() {
        this.reviewQueue = [];
    }

    addToQueue(drug) {
        this.reviewQueue.push({
            ...drug,
            repetitions: 0,
            interval: 1,
            easeFactor: 2.5,
            nextReview: Date.now()
        });
    }

    calculateNextReview(card, quality) {
        if (quality < 3) {
            card.repetitions = 0;
            card.interval = 1;
        } else {
            card.repetitions++;

            if (card.repetitions === 1) {
                card.interval = 1;
            } else if (card.repetitions === 2) {
                card.interval = 3;
            } else {
                card.interval *= card.easeFactor;
            }

            card.easeFactor = Math.max(
                1.3,
                card.easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
            );
        }

        card.nextReview = Date.now() + card.interval * 24 * 60 * 60 * 1000;

        return card;
    }
}

const spacedRepetition = new SpacedRepetition();