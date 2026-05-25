class KnowledgePanel {

    renderDrugKnowledge(drug) {

        const panel =
            document.getElementById('knowledgePanel');

        if (!panel) return;

        panel.innerHTML = `
            <h2>${drug.Drug_Name}</h2>

            <p>
                <strong>Main System:</strong>
                ${drug.Main_Class}
            </p>

            <p>
                <strong>Subclass:</strong>
                ${drug.Subclass}
            </p>

            <p>
                <strong>Mechanism:</strong>
                ${drug.Mechanism_Category_Tags}
            </p>

            <p>
                <strong>Action:</strong>
                ${drug.Pharmacological_Group}
            </p>

            <button id="speakDrugBtn">
                🔊 Speak Drug
            </button>
        `;

        document
            .getElementById('speakDrugBtn')
            .addEventListener('click', () => {

                speechSynthesisEngine
                    .speakDrug(drug);

            });

        relatedDrugEngine
            .renderRelatedDrugs(drug);
    }
}

const knowledgePanel =
    new KnowledgePanel();