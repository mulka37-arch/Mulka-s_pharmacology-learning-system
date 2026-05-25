class KnowledgeGraph {

    getRelatedDrugs(drug) {

        return drugsDatabase.filter(item => {

            return (
                item.Main_Class === drug.Main_Class ||
                item.Subclass === drug.Subclass ||
                item.Mechanism_Category_Tags === drug.Mechanism_Category_Tags
            );

        }).slice(0, 10);
    }
}

const knowledgeGraph = new KnowledgeGraph();