
/* =====================================
   SMARTSCAN VERSION 1.0
   DOCUMENT SCANNER ENGINE
===================================== */

const SmartScanner = (() => {

    let originalImage = null;
    let currentImage = null;
    let rotation = 0;
    let currentFilter = "original";

    // LOAD IMAGE FROM FILE
    function loadImage(file) {

        return new Promise((resolve, reject) => {

            if (!file || !file.type.startsWith("image/")) {
                reject(new Error("Please select a valid image."));
                return;
            }

            const reader = new FileReader();

            reader.onload = () => {

                const image = new Image();

                image.onload = () => {

                    originalImage = image;
                    currentImage = image;

                    rotation = 0;
                    currentFilter = "original";

                    resolve(image);
                };

                image.onerror = () => {
                    reject(new Error("Unable to read this image."));
                };

                image.src = reader.result;
            };

            reader.onerror = () => {
                reject(new Error("Unable to load the selected file."));
            };

            reader.readAsDataURL(file);

        });
    }

    // CHECK IMAGE STATUS
    function isLoaded() {
        return originalImage !== null;
    }

    // GET IMAGE FILTER
    function getFilter() {

        switch (currentFilter) {

            case "grayscale":
                return "grayscale(100%)";

            case "blackwhite":
                return "grayscale(100%) contrast(180%) brightness(110%)";

            case "color":
                return "saturate(150%) contrast(110%)";

            default:
                return "none";
        }
    }

    // CREATE PROCESSING CANVAS
    function createCanvas() {

        if (!currentImage) {
            throw new Error("No document loaded.");
        }

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

        if (!context) {
            throw new Error("Unable to create image canvas.");
        }

        const width = currentImage.width;
        const height = currentImage.height;

        const sideways = rotation % 180 !== 0;

        canvas.width = sideways ? height : width;
        canvas.height = sideways ? width : height;

        context.translate(canvas.width / 2, canvas.height / 2);

        context.rotate(rotation * Math.PI / 180);

        context.filter = getFilter();

        context.drawImage(
            currentImage,
            -width / 2,
            -height / 2,
            width,
            height
        );

        context.filter = "none";

        return canvas;
    }

    // ROTATE DOCUMENT
    function rotate(degrees = 90) {

        if (!isLoaded()) {
            throw new Error("Load an image first.");
        }

        rotation = (rotation + degrees + 360) % 360;

        return createCanvas();
    }

    // APPLY IMAGE FILTER
    function applyFilter(filter) {

        if (!isLoaded()) {
            throw new Error("Load an image first.");
        }

        const availableFilters = [
            "original",
            "color",
            "grayscale",
            "blackwhite"
        ];

        if (!availableFilters.includes(filter)) {
            throw new Error("Unsupported filter.");
        }

        currentFilter = filter;

        return createCanvas();
    }

    // RESET IMAGE EDITS
    function reset() {

        if (!originalImage) {
            return null;
        }

        currentImage = originalImage;
        rotation = 0;
        currentFilter = "original";

        return createCanvas();
    }

    // EXPORT IMAGE
    function exportImage(format = "image/jpeg", quality = 0.92) {

        const canvas = createCanvas();

        return canvas.toDataURL(format, quality);
    }

    // GET CURRENT CANVAS
    function getCanvas() {

        return createCanvas();
    }

    // GET CURRENT IMAGE SETTINGS
    function getSettings() {

        return {
            rotation,
            filter: currentFilter
        };
    }

    // PUBLIC FUNCTIONS
    return {
        loadImage,
        rotate,
        applyFilter,
        reset,
        exportImage,
        getCanvas,
        isLoaded,
        getSettings
    };

})();
