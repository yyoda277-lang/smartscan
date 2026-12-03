
/* =====================================
   SMARTSCAN VERSION 1.0
   Main Application Controller
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    // GET HTML ELEMENTS
    const cameraInput = document.getElementById("cameraInput");
    const galleryInput = document.getElementById("galleryInput");
    const documentInput = document.getElementById("documentInput");

    const scanButton = document.getElementById("scanButton");
    const galleryButton = document.getElementById("galleryButton");
    const filesButton = document.getElementById("filesButton");
    const bottomScanButton = document.getElementById("bottomScanButton");
    const startScanningButton = document.getElementById("startScanningButton");

    const searchInput = document.getElementById("searchInput");
    const documentList = document.getElementById("documentList");

    // OPEN CAMERA
    function openCamera() {
        cameraInput.click();
    }

    // OPEN GALLERY
    function openGallery() {
        galleryInput.click();
    }

    // OPEN FILE BROWSER
    function openFiles() {
        documentInput.click();
    }

    // CAMERA BUTTONS
    scanButton.addEventListener("click", openCamera);
    bottomScanButton.addEventListener("click", openCamera);
    startScanningButton.addEventListener("click", openCamera);

    // GALLERY BUTTON
    galleryButton.addEventListener("click", openGallery);

    // FILES BUTTON
    filesButton.addEventListener("click", openFiles);

    // TEMPORARY IMAGE PREVIEW
    function handleImages(event) {

        const files = Array.from(event.target.files);

        if (files.length === 0) return;

        files.forEach(file => {

            if (!file.type.startsWith("image/")) {
                alert("Please select an image.");
                return;
            }

            const imageURL = URL.createObjectURL(file);

            const card = document.createElement("div");
            card.className = "document-card";

            const thumbnail = document.createElement("img");
            thumbnail.className = "document-thumbnail";
            thumbnail.src = imageURL;
            thumbnail.alt = "Document preview";

            const info = document.createElement("div");
            info.className = "document-info";

            const title = document.createElement("h3");
            title.textContent = file.name;

            const details = document.createElement("p");
            details.textContent = "Image imported • Not yet saved";

            info.appendChild(title);
            info.appendChild(details);

            card.appendChild(thumbnail);
            card.appendChild(info);

            documentList.prepend(card);

        });

        const emptyState = document.getElementById("emptyState");

        if (emptyState) {
            emptyState.remove();
        }

        // Allow the same image to be selected again.
        event.target.value = "";
    }

    // HANDLE CAMERA PHOTOS
    cameraInput.addEventListener("change", handleImages);

    // HANDLE GALLERY PHOTOS
    galleryInput.addEventListener("change", handleImages);

    // HANDLE IMAGE FILES
    documentInput.addEventListener("change", handleImages);

    // SEARCH DOCUMENTS
    searchInput.addEventListener("input", () => {

        const searchTerm = searchInput.value.toLowerCase();

        const cards = document.querySelectorAll(".document-card");

        cards.forEach(card => {

            const name = card.querySelector("h3").textContent.toLowerCase();

            card.style.display = name.includes(searchTerm)
                ? "flex"
                : "none";

        });

    });

    // DOCUMENT CATEGORY BUTTONS
    document.querySelectorAll(".category").forEach(button => {

        button.addEventListener("click", () => {

            document.querySelectorAll(".category").forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            // Category filtering will be connected
            // to the document database in a later step.

        });

    });

    // BOTTOM NAVIGATION
    document.querySelectorAll(".nav-item").forEach(button => {

        button.addEventListener("click", () => {

            if (button.id === "bottomScanButton") return;

            document.querySelectorAll(".nav-item").forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            const page = button.dataset.page;

            if (page !== "home") {
                alert(page.charAt(0).toUpperCase() + page.slice(1) +
                    " section is coming soon.");
            }

        });

    });

    // VIEW ALL BUTTON
    document.getElementById("viewAllButton").addEventListener("click", () => {
        searchInput.focus();
    });

    console.log("SmartScan Version 1.0 initialized successfully.");

});
