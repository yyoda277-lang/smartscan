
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

    const editorModal = document.getElementById("editorModal");
    const editorCanvas = document.getElementById("editorCanvas");

    const closeEditor = document.getElementById("closeEditor");
    const saveScan = document.getElementById("saveScan");
    const rotateLeft = document.getElementById("rotateLeft");
    const rotateRight = document.getElementById("rotateRight");

    const searchInput = document.getElementById("searchInput");

    let currentFileName = "SmartScan-document";

    // CHECK REQUIRED ELEMENTS
    if (!cameraInput || !galleryInput || !editorModal || !editorCanvas) {
        console.error("SmartScan: Some required HTML elements are missing.");
        return;
    }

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

    // CONNECT SCAN BUTTONS
    [scanButton, bottomScanButton, startScanningButton].forEach(button => {
        if (button) {
            button.addEventListener("click", openCamera);
        }
    });

    // CONNECT GALLERY
    if (galleryButton) {
        galleryButton.addEventListener("click", openGallery);
    }

    // CONNECT FILES
    if (filesButton && documentInput) {
        filesButton.addEventListener("click", openFiles);
    }

    // DISPLAY IMAGE IN EDITOR
    function showEditor() {

        const canvas = SmartScanner.getCanvas();

        editorCanvas.width = canvas.width;
        editorCanvas.height = canvas.height;

        const context = editorCanvas.getContext("2d");

        context.clearRect(
            0,
            0,
            editorCanvas.width,
            editorCanvas.height
        );

        context.drawImage(canvas, 0, 0);

        editorModal.hidden = false;
    }

    // LOAD IMAGE INTO SCANNER
    async function openImage(file) {

        if (!file || !file.type.startsWith("image/")) {
            alert("Please select a valid image.");
            return;
        }

        try {

            currentFileName = file.name.replace(/\.[^/.]+$/, "")
                || "SmartScan-document";

            await SmartScanner.loadImage(file);

            showEditor();

        } catch (error) {

            console.error("Image loading error:", error);

            alert("Unable to open this image. Please try again.");

        }
    }

    // HANDLE CAMERA PHOTOS
    cameraInput.addEventListener("change", event => {

        const file = event.target.files[0];

        if (file) {
            openImage(file);
        }

        event.target.value = "";

    });

    // HANDLE GALLERY PHOTOS
    galleryInput.addEventListener("change", event => {

        const file = event.target.files[0];

        if (file) {
            openImage(file);
        }

        event.target.value = "";

    });

    // HANDLE FILE IMPORT
    if (documentInput) {

        documentInput.addEventListener("change", event => {

            const files = Array.from(event.target.files);

            if (files.length === 0) return;

            const file = files[0];

            if (file.type.startsWith("image/")) {
                openImage(file);
            } else if (file.type === "application/pdf") {
                alert("PDF viewing will be added in a future version.");
            } else {
                alert("Unsupported file type.");
            }

            event.target.value = "";

        });

    }

    // ROTATE LEFT
    if (rotateLeft) {

        rotateLeft.addEventListener("click", () => {

            try {
                SmartScanner.rotate(270);
                showEditor();
            } catch (error) {
                console.error(error);
                alert("Unable to rotate image.");
            }

        });

    }

    // ROTATE RIGHT
    if (rotateRight) {

        rotateRight.addEventListener("click", () => {

            try {
                SmartScanner.rotate(90);
                showEditor();
            } catch (error) {
                console.error(error);
                alert("Unable to rotate image.");
            }

        });

    }

    // APPLY IMAGE FILTERS
    document.querySelectorAll("[data-filter]").forEach(button => {

        button.addEventListener("click", () => {

            try {

                const filter = button.dataset.filter;

                SmartScanner.applyFilter(filter);

                showEditor();

            } catch (error) {

                console.error(error);
                alert("Unable to apply this filter.");

            }

        });

    });

    // CLOSE EDITOR
    if (closeEditor) {

        closeEditor.addEventListener("click", () => {

            editorModal.hidden = true;

            SmartScanner.reset();

        });

    }

    // DOWNLOAD EDITED IMAGE
    if (saveScan) {

        saveScan.addEventListener("click", () => {

            try {

                const canvas = SmartScanner.getCanvas();

                canvas.toBlob(blob => {

                    if (!blob) {
                        alert("Unable to export image.");
                        return;
                    }

                    const url = URL.createObjectURL(blob);

                    const link = document.createElement("a");

                    link.href = url;
                    link.download = currentFileName + "-scanned.jpg";

                    document.body.appendChild(link);

                    link.click();

                    link.remove();

                    setTimeout(() => {
                        URL.revokeObjectURL(url);
                    }, 1000);

                    alert("Scanned image downloaded successfully.");

                }, "image/jpeg", 0.92);

            } catch (error) {

                console.error(error);
                alert("Unable to download this image.");

            }

        });

    }

    // SEARCH DOCUMENTS
    if (searchInput) {

        searchInput.addEventListener("input", () => {

            const searchTerm = searchInput.value.toLowerCase();

            document.querySelectorAll(".document-card").forEach(card => {

                const title = card.querySelector("h3");

                const name = title
                    ? title.textContent.toLowerCase()
                    : "";

                card.style.display = name.includes(searchTerm)
                    ? "flex"
                    : "none";

            });

        });

    }

    // DOCUMENT CATEGORY BUTTONS
    document.querySelectorAll(".category").forEach(button => {

        button.addEventListener("click", () => {

            document.querySelectorAll(".category").forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            // Database filtering will be added later.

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

            if (page && page !== "home") {

                alert(
                    page.charAt(0).toUpperCase() +
                    page.slice(1) +
                    " section is coming soon."
                );

            }

        });

    });

    // VIEW ALL DOCUMENTS
    const viewAllButton = document.getElementById("viewAllButton");

    if (viewAllButton && searchInput) {
        viewAllButton.addEventListener("click", () => {
            searchInput.focus();
        });
    }

    console.log("SmartScan Version 1.0 initialized successfully.");

});
