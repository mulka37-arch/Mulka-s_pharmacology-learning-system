class MultiSelectEngine {

    constructor() {
        this.selectedSubclasses = [];
    }

    toggleSubclass(subclass) {

        if (this.selectedSubclasses.includes(subclass)) {

            this.selectedSubclasses =
                this.selectedSubclasses.filter(
                    item => item !== subclass
                );

        } else {

            this.selectedSubclasses.push(subclass);
        }

        this.renderSelectedChips();

        this.applyMultiFilter();
    }

    renderSelectedChips() {

        const container =
            document.getElementById('selectedChips');

        if (!container) return;

        container.innerHTML = '';

        this.selectedSubclasses.forEach(subclass => {

            const chip =
                document.createElement('div');

            chip.classList.add('filter-chip');

            chip.innerHTML = `
                ${subclass}
                <span class="chip-remove">×</span>
            `;

            chip.addEventListener('click', () => {
                this.toggleSubclass(subclass);
            });

            container.appendChild(chip);
        });
    }

    applyMultiFilter() {

        if (!this.selectedSubclasses.length) {
            renderDrugTable(drugsDatabase);
            return;
        }

        const filtered =
            drugsDatabase.filter(drug =>
                this.selectedSubclasses.includes(drug.Subclass)
            );

        renderDrugTable(filtered);
    }
}

const multiSelectEngine = new MultiSelectEngine();