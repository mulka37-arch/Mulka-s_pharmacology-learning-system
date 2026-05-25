class RelationalFilterEngine {

    constructor() {
        this.activeFilters = {
            systems: [],
            subclasses: [],
            mechanisms: [],
            actions: [],
            tags: []
        };
    }

    updateFilter(type, values) {
        this.activeFilters[type] = values;
        return this.applyFilters();
    }

    applyFilters() {

        return drugsDatabase.filter(drug => {

            const systemMatch =
                !this.activeFilters.systems.length ||
                this.activeFilters.systems.includes(drug.Main_Class);

            const subclassMatch =
                !this.activeFilters.subclasses.length ||
                this.activeFilters.subclasses.includes(drug.Subclass);

            const mechanismMatch =
                !this.activeFilters.mechanisms.length ||
                this.activeFilters.mechanisms.includes(drug.Mechanism_Category_Tags);

            const actionMatch =
                !this.activeFilters.actions.length ||
                this.activeFilters.actions.includes(drug.Pharmacological_Group);

            return (
                systemMatch &&
                subclassMatch &&
                mechanismMatch &&
                actionMatch
            );
        });
    }
}

const relationalFilterEngine = new RelationalFilterEngine();