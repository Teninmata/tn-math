// List of your local file paths mapped to game configurations
const zonesData = [
    { id: 1, name: "Zone 1", author: "Author 1", path: "main-html/1.html", popular: 45, featured: true },
    { id: 2, name: "Zone 2", author: "Author 2", path: "main-html/2.html", popular: 120, featured: false },
    { id: 3, name: "Zone 3", author: "Author 3", path: "main-html/3.html", popular: 85, featured: false },
    { id: 4, name: "Zone 4", author: "Author 4", path: "main-html/4.html", popular: 10, featured: true },
    { id: 5, name: "Zone 5", author: "Author 5", path: "main-html/5.html", popular: 125, featured: true },
    { id: 6, name: "Zone 6", author: "Author 6", path: "main-html/6.html", popular: 90, featured: false }
];

// Initialize application when the DOM is fully loaded
document.addEventListener("DOMContentLoaded", () => {
    displayZones(zonesData);
});

// Displays cards in both the 'Featured' and 'All Zones' container layouts
function displayZones(data) {
    const container = document.getElementById("container");
    const featuredContainer = document.getElementById("featuredZones");
    
    container.innerHTML = "";
    featuredContainer.innerHTML = "";

    if (data.length === 0) {
        container.innerHTML = "<p class='no-results'>No zones found matching your criteria.</p>";
        return;
    }

    data.forEach(zone => {
        // Build the interactive card element
        const card = document.createElement("div");
        card.className = "zone-card";
        card.innerHTML = `
            <h3>${zone.name}</h3>
            <p>by ${zone.author}</p>
        `;
        card.onclick = () => openZone(zone);

        // Sort into respective DOM trees
        if (zone.featured) {
            featuredContainer.appendChild(card.cloneNode(true));
        }
        container.appendChild(card);
    });
}

// Handles user text indexing inside the main header input
function filterZones() {
    const query = document.getElementById("searchBar").value.toLowerCase();
    const filtered = zonesData.filter(zone => 
        zone.name.toLowerCase().includes(query) || 
        zone.author.toLowerCase().includes(query)
    );
    displayZones(filtered);
}

// Sorts data structure layouts sequentially on value change trigger events
function sortZones() {
    const sortBy = document.getElementById("sortOptions").value;
    let sorted = [...zonesData];

    if (sortBy === "name") {
        sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "id") {
        sorted.sort((a, b) => a.id - b.id);
    } else if (sortBy === "popular") {
        sorted.sort((a, b) => b.popular - a.popular); // Descending popular order
    }

    displayZones(sorted);
}

// Sets data properties inside iframe wrapper frame layout elements
function openZone(zone) {
    const viewer = document.getElementById("zoneViewer");
    const frame = document.getElementById("zoneFrame");
    const title = document.getElementById("zoneName");
    const author = document.getElementById("zoneAuthor");
    const idSpan = document.getElementById("zoneId");

    title.innerText = zone.name;
    author.innerText = `by ${zone.author}`;
    idSpan.innerText = zone.id;
    frame.src = zone.path; // Loads relative main branch folder path context safely

    viewer.style.display = "block";
}

// Resets view properties to safely terminate processes execution loops
function closeZone() {
    const viewer = document.getElementById("zoneViewer");
    const frame = document.getElementById("zoneFrame");
    
    viewer.style.display = "none";
    frame.src = ""; // Clears allocation maps to optimize thread runtimes
}

// Utility requests execution loops mapping logic loops to native system configurations
function fullscreenZone() {
    const frame = document.getElementById("zoneFrame");
    if (frame.requestFullscreen) {
        frame.requestFullscreen();
    } else if (frame.webkitRequestFullscreen) {
        frame.webkitRequestFullscreen();
    } else if (frame.msRequestFullscreen) {
        frame.msRequestFullscreen();
    }
}

// Clones document configurations inside blank instances to clear environment markers
function aboutBlank() {
    const frame = document.getElementById("zoneFrame");
    if (!frame.src) return;

    const win = window.open();
    if (!win) {
        alert("Pop-up blocked! Please allow pop-ups to open pages in clean context environments.");
        return;
    }

    win.document.body.style.margin = "0";
    win.document.body.style.height = "100vh";
    
    const iframe = win.document.createElement("iframe");
    iframe.style.border = "none";
    iframe.style.width = "100%";
    iframe.style.height = "100%";
    iframe.src = frame.src;
    
    win.document.body.appendChild(iframe);
}

// Builds explicit mapping references to force download processing
function downloadZone() {
    const frame = document.getElementById("zoneFrame");
    const name = document.getElementById("zoneName").innerText;
    if (!frame.src) return;

    const a = document.createElement("a");
    a.href = frame.src;
    a.download = `${name.replace(/\s+/g, '_')}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
}

// Modal handling routines
function openPopup(title, content) {
    document.getElementById("popupTitle").innerText = title;
    document.getElementById("popupBody").innerHTML = content;
    document.getElementById("popupOverlay").style.display = "flex";
}

function closePopup() {
    document.getElementById("popupOverlay").style.display = "none";
}

// Dummy hooks linking interface placeholders cleanly to prevent execution halts
function loadDMCA() { openPopup("DMCA Policy", "<p>Standard DMCA warning guidelines run logs context content.</p>"); }
function showContact() { openPopup("Contact Us", "<p>Reach out to the support group via official account indices.</p>"); }
function loadPrivacy() { openPopup("Privacy Policy", "<p>Your execution runtime metadata handles data maps securely here.</p>"); }
function saveData() { alert("Application configuration variables saved to memory profiles successfully."); }
function loadData(event) { alert("Parsing input target profile data logs wrapper."); }
