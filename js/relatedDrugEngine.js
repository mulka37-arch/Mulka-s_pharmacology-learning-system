class RelatedDrugEngine {

    getRelatedDrugs(drug) {

        return drugsDatabase.filter(item => {

            return (
                item.Subclass === drug.Subclass ||
                item.Mechanism_Category_Tags ===
                drug.Mechanism_Category_Tags
            );

        }).slice(0, 8);
    }

    renderRelatedDrugs(drug) {

        const container =
            document.getElementById('relatedDrugs');

        if (!container) return;

        container.innerHTML = '';

        const related =
            this.getRelatedDrugs(drug);

        related.forEach(item => {

            const div =
                document.createElement('div');

            div.classList.add('related-drug-item');

            div.textContent =
                item.Drug_Name;

            container.appendChild(div);
        });
    }
}

const relatedDrugEngine =
    new RelatedDrugEngine();