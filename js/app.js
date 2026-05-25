console.log(
    "Pharmacology Learning System Started"
);

function initializeDashboard() {

    console.log(
        "Dashboard Initialized"
    );

}

function renderDrugTable(data) {

    const tbody =
        document.getElementById(
            'drugTableBody'
        );

    if (!tbody) return;

    tbody.innerHTML = '';

    data.forEach(drug => {

        const row =
            document.createElement('tr');

        row.innerHTML = `

            <td>${drug.Drug_Name || ''}</td>

            <td>${drug.Main_Class || ''}</td>

            <td>${drug.Subclass || ''}</td>

            <td>${drug.Sub_Subclass || ''}</td>

            <td>${drug.Mechanism_Category_Tags || ''}</td>

            <td>${drug.Pharmacological_Group || ''}</td>

        `;

        row.addEventListener('click', () => {

            if (
                typeof knowledgePanel !==
                'undefined'
            ) {

                knowledgePanel
                    .renderDrugKnowledge(drug);

            }

            if (
                typeof knowledgeGraphVisualizer !==
                'undefined'
            ) {

                knowledgeGraphVisualizer
                    .renderGraph(drug);

            }

            if (
                typeof relatedDrugEngine !==
                'undefined'
            ) {

                relatedDrugEngine
                    .renderRelatedDrugs(drug);

            }

        });

        tbody.appendChild(row);

    });

}

window.addEventListener(
    'DOMContentLoaded',
    async () => {

        initializeDashboard();

        if (
            typeof loadDatabase !==
            'undefined'
        ) {

            await loadDatabase();

        }

        if (
            typeof initializeFilters !==
            'undefined'
        ) {

            initializeFilters();

        }

    }
);

let sortDirection = true;

function sortTable(columnIndex) {

    const tbody =
        document.getElementById(
            'drugTableBody'
        );

    const rows =
        Array.from(
            tbody.querySelectorAll('tr')
        );

    rows.sort((a, b) => {

        const aText =
            a.children[columnIndex]
                .textContent
                .trim()
                .toLowerCase();

        const bText =
            b.children[columnIndex]
                .textContent
                .trim()
                .toLowerCase();

        return sortDirection

            ? aText.localeCompare(bText)

            : bText.localeCompare(aText);

    });

    sortDirection = !sortDirection;

    tbody.innerHTML = '';

    rows.forEach(row =>
        tbody.appendChild(row)
    );
}