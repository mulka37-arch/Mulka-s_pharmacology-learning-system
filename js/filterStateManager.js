class FilterStateManager {

    constructor() {

        this.state = {
            system: '',
            subclass: '',
            mechanism: '',
            action: ''
        };
    }

    updateState(key, value) {

        this.state[key] = value;

        this.synchronizeFilters();

        this.applyFinalFilter();
    }

    getFilteredDataset() {

        return drugsDatabase.filter(drug => {

            const systemMatch =
                !this.state.system ||
                drug.Main_Class === this.state.system;

            const subclassMatch =
                !this.state.subclass ||
                drug.Subclass === this.state.subclass;

            const mechanismMatch =
                !this.state.mechanism ||
                drug.Mechanism_Category_Tags ===
                this.state.mechanism;

            const actionMatch =
                !this.state.action ||
                drug.Pharmacological_Group ===
                this.state.action;

            return (
                systemMatch &&
                subclassMatch &&
                mechanismMatch &&
                actionMatch
            );
        });
    }

    synchronizeFilters() {

        const filtered =
            this.getFilteredDataset();

        this.updateDropdown(
            'subclassFilter',
            filtered.map(drug => drug.Subclass),
            'All Therapeutic Classes'
        );

        this.updateDropdown(
            'mechanismFilter',
            filtered.map(drug => drug.Mechanism_Category_Tags),
            'All Mechanisms'
        );

        this.updateDropdown(
            'actionFilter',
            filtered.map(drug => drug.Pharmacological_Group),
            'All Actions'
        );
    }

    updateDropdown(id, values, defaultText) {

        const dropdown =
            document.getElementById(id);

        const currentValue =
            dropdown.value;

        dropdown.innerHTML =
            `<option value="">${defaultText}</option>`;

        [...new Set(values)]
            .sort()
            .forEach(value => {

                if (!value) return;

                const option =
                    document.createElement('option');

                option.value = value;
                option.textContent = value;

                dropdown.appendChild(option);
            });

        if (
            [...dropdown.options]
            .some(option =>
                option.value === currentValue
            )
        ) {
            dropdown.value = currentValue;
        }
    }

    applyFinalFilter() {

        const filtered =
            this.getFilteredDataset();

        renderDrugTable(filtered);

        console.log(
            'Synchronized Query:',
            this.state
        );
    }
}

const filterStateManager =
    new FilterStateManager();