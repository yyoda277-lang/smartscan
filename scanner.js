
/* =====================================
   SMARTSCAN VERSION 1.0
   DOCUMENT SCANNER ENGINE
===================================== */

const SmartScanner = (() => {

    let originalImage = null;
    let currentImage = null;
    let rotation = 0;
    let currentFilter = "original";

    // CREATE IMAGE FROM FILE
    function loadImage(file) {

        return new Promise((resolve, reject) => {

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

                image.onerror = reject;
                image.src = reader.result;

            };

            reader.onerror = reject;
            reader.readAsDataURL(file);

        });

    }

    // CREATE PROCESSING CANVAS
    function createCanvas() {

        if (!currentImage) {
            throw new Error("No document loaded.");
        }

        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");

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

    // ROTATE DOCUMENT
    function rotate(degrees = 90) {

        rotation = (rotation + degrees + 360) % 360;

        return createCanvas();

    }

    // APPLY FILTER
    function applyFilter(filter) {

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

    // RESTORE ORIGINAL IMAGE
    function reset() {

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

    // CHECK IMAGE STATUS
    function isLoaded() {

        return originalImage !== null;

    }

    // PUBLIC FUNCTIONS
    return {
        loadImage,
        rotate,
        applyFilter,
        reset,
        exportImage,
        getCanvas,
        isLoaded
    };

})();
