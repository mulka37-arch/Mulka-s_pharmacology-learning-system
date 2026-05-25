# ==========================================
# PHARMACOLOGY LEARNING SYSTEM SETUP SCRIPT
# ==========================================

Write-Host "Starting Pharmacology Learning System Setup..."

# ------------------------------------------
# CREATE FOLDERS
# ------------------------------------------

$folders = @(
    "css",
    "js",
    "data",
    "icons"
)

foreach ($folder in $folders) {
    New-Item -ItemType Directory -Force -Path $folder
}

# ------------------------------------------
# CREATE MAIN FILES
# ------------------------------------------

$files = @(
    "index.html",
    "manifest.json",
    "service-worker.js",

    "css/style.css",

    "js/app.js",
    "js/database.js",
    "js/filterEngine.js",
    "js/spacedRepetition.js",
    "js/memoryAnalytics.js",
    "js/reviewScheduler.js",
    "js/weakTopicEngine.js",
    "js/masteryTracker.js",
    "js/rapidRevision.js",
    "js/mcqEngine.js",
    "js/aiLearningEngine.js",
    "js/visualMapEngine.js",
    "js/mnemonicEngine.js",
    "js/voiceRecall.js",

    "data/drugs.json",
    "data/Systems_Index.json",
    "data/Therapeutic_Classes.json",
    "data/Mechanism_Index.json",
    "data/Pharmacological_Actions.json",
    "data/Learning_Tags.json",
    "data/Revision_Tracking.json"
)

foreach ($file in $files) {
    New-Item -ItemType File -Force -Path $file
}

# ------------------------------------------
# CREATE INDEX.HTML
# ------------------------------------------

$indexContent = @"
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Pharmacology Learning System</title>

    <link rel="manifest" href="manifest.json">
    <link rel="stylesheet" href="css/style.css">

    <meta name="theme-color" content="#003366">
</head>
<body>

    <h1>Pharmacology Learning Operating System</h1>

    <script src="js/database.js"></script>
    <script src="js/filterEngine.js"></script>
    <script src="js/spacedRepetition.js"></script>
    <script src="js/memoryAnalytics.js"></script>
    <script src="js/reviewScheduler.js"></script>
    <script src="js/weakTopicEngine.js"></script>
    <script src="js/masteryTracker.js"></script>
    <script src="js/rapidRevision.js"></script>
    <script src="js/mcqEngine.js"></script>
    <script src="js/aiLearningEngine.js"></script>
    <script src="js/visualMapEngine.js"></script>
    <script src="js/mnemonicEngine.js"></script>
    <script src="js/voiceRecall.js"></script>
    <script src="js/app.js"></script>

</body>
</html>
"@

Set-Content -Path "index.html" -Value $indexContent

# ------------------------------------------
# CREATE STYLE.CSS
# ------------------------------------------

$cssContent = @"
body {
    font-family: Arial;
    background: #f5f7fb;
    padding: 40px;
}

h1 {
    color: #003366;
}
"@

Set-Content -Path "css/style.css" -Value $cssContent

# ------------------------------------------
# CREATE APP.JS
# ------------------------------------------

$appContent = @"
console.log('Pharmacology Learning System Started');
"@

Set-Content -Path "js/app.js" -Value $appContent

# ------------------------------------------
# CREATE MANIFEST.JSON
# ------------------------------------------

$manifestContent = @"
{
  "name": "Pharmacology Learning Operating System",
  "short_name": "PharmaLearn",
  "start_url": "/index.html",
  "display": "standalone",
  "background_color": "#ffffff",
  "theme_color": "#003366"
}
"@

Set-Content -Path "manifest.json" -Value $manifestContent

# ------------------------------------------
# CREATE SERVICE WORKER
# ------------------------------------------

$swContent = @"
self.addEventListener('install', event => {
    console.log('Service Worker Installed');
});
"@

Set-Content -Path "service-worker.js" -Value $swContent

# ------------------------------------------
# OPEN PROJECT FOLDER
# ------------------------------------------

Start-Process .

Write-Host ""
Write-Host "=================================="
Write-Host "SETUP COMPLETED SUCCESSFULLY"
Write-Host "=================================="
Write-Host ""
Write-Host "Folders and files were created."
Write-Host "Now paste the Batch 3-5 code into respective files."
Write-Host ""