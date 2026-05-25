class KnowledgeGraphVisualizer {

    renderGraph(drug) {

        const graph =
            document.getElementById('knowledgeGraph');

        if (!graph) return;

        graph.innerHTML = `
            <div class="graph-node">
                ${drug.Drug_Name}
            </div>

            <div class="graph-arrow">↓</div>

            <div class="graph-node">
                ${drug.Mechanism_Category_Tags}
            </div>

            <div class="graph-arrow">↓</div>

            <div class="graph-node">
                ${drug.Pharmacological_Group}
            </div>
        `;
    }
}

const knowledgeGraphVisualizer =
    new KnowledgeGraphVisualizer();