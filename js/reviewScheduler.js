class ReviewScheduler {
    constructor() {
        this.schedule = JSON.parse(localStorage.getItem('reviewSchedule')) || [];
    }

    scheduleReview(drug, quality) {
        let interval;

        switch (quality) {
            case 1:
                interval = 10 * 60 * 1000;
                break;
            case 2:
                interval = 24 * 60 * 60 * 1000;
                break;
            case 3:
                interval = 3 * 24 * 60 * 60 * 1000;
                break;
            case 4:
                interval = 7 * 24 * 60 * 60 * 1000;
                break;
            case 5:
                interval = 30 * 24 * 60 * 60 * 1000;
                break;
            default:
                interval = 24 * 60 * 60 * 1000;
        }

        const nextReview = Date.now() + interval;

        this.schedule.push({
            drugId: drug.Drug_ID,
            drugName: drug.Drug_Name,
            nextReview,
            quality
        });

        localStorage.setItem('reviewSchedule', JSON.stringify(this.schedule));
    }

    getDueReviews() {
        return this.schedule.filter(item => item.nextReview <= Date.now());
    }
}

const reviewScheduler = new ReviewScheduler();