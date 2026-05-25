function initializeFilters() {

    const systemFilter =
        document.getElementById('systemFilter');

    const subclassFilter =
        document.getElementById('subclassFilter');

    const mechanismFilter =
        document.getElementById('mechanismFilter');

    const actionFilter =
        document.getElementById('actionFilter');

    populateFilter(
        systemFilter,
        'Main_Class'
    );

    systemFilter.addEventListener(
        'change',
        event => {

            filterStateManager.updateState(
                'system',
                event.target.value
            );
        }
    );

    subclassFilter.addEventListener(
        'change',
        event => {

            filterStateManager.updateState(
                'subclass',
                event.target.value
            );
        }
    );

    mechanismFilter.addEventListener(
        'change',
        event => {

            filterStateManager.updateState(
                'mechanism',
                event.target.value
            );
        }
    );

    actionFilter.addEventListener(
        'change',
        event => {

            filterStateManager.updateState(
                'action',
                event.target.value
            );
        }
    );
}

function populateFilter(
    dropdown,
    property
) {

    const values =
        [...new Set(
            drugsDatabase.map(
                drug => drug[property]
            )
        )];

    values.sort().forEach(value => {

        if (!value) return;

        const option =
            document.createElement('option');

        option.value = value;
        option.textContent = value;

        dropdown.appendChild(option);
    });
}