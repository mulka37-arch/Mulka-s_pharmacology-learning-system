class DynamicFilterSync {

    updateSubclassOptions(selectedSystem) {

        const subclassFilter = document.getElementById('subclassFilter');

        subclassFilter.innerHTML =
            '<option value=\"\">All Therapeutic Classes</option>';

        const subclasses = [
            ...new Set(
                drugsDatabase
                    .filter(drug => !selectedSystem || drug.Main_Class === selectedSystem)
                    .map(drug => drug.Subclass)
            )
        ];

        subclasses.sort().forEach(subclass => {

            const option = document.createElement('option');

            option.value = subclass;
            option.textContent = subclass;

            subclassFilter.appendChild(option);
        });
    }
}

const dynamicFilterSync = new DynamicFilterSync();