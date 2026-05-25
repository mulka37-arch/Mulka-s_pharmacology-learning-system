let drugsDatabase = [];

async function loadDatabase() {
    const response = await fetch('data/Drugs_Master.json')
    drugsDatabase = await response.json();

    initializeDashboard();
    initializeFilters();
    renderDrugTable(drugsDatabase);
   
}