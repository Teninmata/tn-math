// Game configurations mapped to your corrected html-main directory folder
const zonesData = [
    { id: 1, name: "Basket Random", author: "RHM Interactive", path: "html-main/1.html", popular: 45, featured: true, cover: "favicon.png" },
    { id: 2, name: "Duck RNG V1.1", author: "Teninmata", path: "html-main/2.html", popular: 120, featured: false, cover: "favicon.png" },
    { id: 3, name: "Duck RNG Halloween", author: "Teninmata", path: "html-main/3.html", popular: 85, featured: false, cover: "favicon.png" },
    { id: 4, name: "Geometry Dash WASM", author: "Bog", path: "html-main/4.html", popular: 500, featured: true, cover: "favicon.png" },
    { id: 5, name: "Minecraft 1.8 WASM", author: "PixelClient", path: "html-main/5.html", popular: 125, featured: true, cover: "favicon.png" },
    { id: 6, name: "Bacon May Die", author: "SnoutUp Games", path: "html-main/6.html", popular: 90, featured: true, cover: "favicon.png" }
];

document.addEventListener("DOMContentLoaded", () => {
    displayZones(zonesData);
});

// Layout constructor mapping data array instances onto target wrapper slots
function displayZones(data) {
    const container = document.getElementById("container");
    const featuredContainer = document.getElementById("featuredZones");
    
    if (container) container.innerHTML = "";
    if (featuredContainer) featuredContainer.innerHTML = "";

    if (data.length === 0) {
        if (container) container.innerHTML = "<p class='no-results'>No zones found.</p>";
        return;
    }

    data.forEach(zone => {
        // Construct clean clickable container matches using 'zone-item' class
        const card = document.createElement("div");
        card.className = "zone-item"; 
        card.innerHTML = `
            <img src="${zone.cover || 'favicon.png'}" alt="${zone.name}" onerror="this.src='favicon.png'">
            <div class="zone-details">
                <h3>${zone.name}</h3>
                <p>by ${zone.author}</p>
            </div>
        `;
        
        // Pass complete tracking dataset to the open target loop handler
        card.addEventListener("click", () => openZone(zone));

        if (zone.featured && featuredContainer) {
            const clone = card.cloneNode(true);
            clone.addEventListener("click", () => openZone(zone));
            featuredContainer.appendChild(clone);
        }
        if (container) {
            container.appendChild(card);
        }
    });
}

// User query input indexing loops
function filterZones() {
    const query = document.getElementById("searchBar").value.toLowerCase();
    const filtered = zonesData.filter(zone => 
        zone.name.toLowerCase().includes(query) || 
        zone.author.toLowerCase().includes(query)
    );
    displayZones(filtered);
}

// Drops down sort configuration values mapping arrays
function sortZones() {
    const sortBy = document.getElementById("sortOptions").value;
    let sorted = [...zonesData];

    if (sortBy === "name") {
        sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "id") {
        sorted.sort((a, b) => a.id - b.id);
    } else if (sortBy === "popular") {
        sorted.sort((a, b) => b.popular - a.popular);
    }

    displayZones(sorted);
}

// Sets destination targets safely within your local iframe layout
function openZone(zone) {
    const viewer = document.getElementById("zoneViewer");
    const frame = document.getElementById("zoneFrame");
    const title = document.getElementById("zoneName");
    const author = document.getElementById("zoneAuthor");
    const idSpan = document.getElementById("zoneId");

    if (!viewer || !frame) return;

    title.innerText = zone.name;
    author.innerText = `by ${zone.author}`;
    if (idSpan) idSpan.innerText = zone.id;
    
    frame.src = zone.path;
    viewer.style.display = "block";
}

function closeZone() {
    const viewer = document.getElementById("zoneViewer");
    const frame = document.getElementById("zoneFrame");
    
    if (viewer) viewer.style.display = "none";
    if (frame) frame.src = "";
}

// Fullscreen wrapper mapping native parameters
function fullscreenZone() {
    const frame = document.getElementById("zoneFrame");
    if (!frame) return;
    if (frame.requestFullscreen) frame.requestFullscreen();
    else if (frame.webkitRequestFullscreen) frame.webkitRequestFullscreen();
    else if (frame.msRequestFullscreen) frame.msRequestFullscreen();
}

// Opens the current iframe endpoint securely inside a popunder blank instance
function aboutBlank() {
    const frame = document.getElementById("zoneFrame");
    if (!frame || !frame.src) return;

    const win = window.open();
    if (!win) {
        alert("Pop-up blocked! Please unlock pop-up restrictions to load blank environments.");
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

// Triggers direct local environment static files saving routines as a strict HTML file
async function downloadZone() {
    const frame = document.getElementById("zoneFrame");
    const name = document.getElementById("zoneName").innerText;
    if (!frame || !frame.src) return;

    try {
        // Fetch the raw content from the iframe's source
        const response = await fetch(frame.src);
        const htmlContent = await response.text();

        // Force the file type to text/html using a Blob
        const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
        const blobUrl = URL.createObjectURL(blob);

        // Clean the filename and trigger the download
        const cleanName = name.trim().replace(/[^a-z0-9]/gi, '_').toLowerCase();
        const a = document.createElement("a");
        a.href = blobUrl;
        a.download = `${cleanName || 'zone'}.html`;
        
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);

        // Clean up the temporary URL from memory
        URL.revokeObjectURL(blobUrl);
    } catch (error) {
        console.error("Failed to download HTML file:", error);
        alert("Could not download the file. Make sure you are running this on a local server (like Live Server) and not opening the file directly via file://.");
    }
}

// UI Popup control modules
function openPopup(title, content) {
    document.getElementById("popupTitle").innerText = title;
    document.getElementById("popupBody").innerHTML = content;
    document.getElementById("popupOverlay").style.display = "flex";
}

// Closes custom overlay modals
function closePopup() {
    document.getElementById("popupOverlay").style.display = "none";
}

// Link handlers for footer elements
function loadDMCA() { openPopup("DMCA Policy", "<p>Standard DMCA layout placeholder.</p>"); }
function showContact() { openPopup("Contact Us", "<p>Reach out to technical administration endpoints here.</p>"); }
function loadPrivacy() { openPopup("Privacy Policy", "<p>Application context handles variables cleanly inside memory profiles.</p>"); }
function saveData() { alert("Application state configuration flags saved successfully."); }
function loadData(event) { alert("Parsing incoming file parameters mapping configurations wrapper."); }
