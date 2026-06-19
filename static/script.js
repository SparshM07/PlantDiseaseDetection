const form = document.getElementById("uploadForm");
const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const previewSection = document.getElementById("previewSection");
const previewCaption = document.getElementById("previewCaption");
const result = document.getElementById("result");
const fileLabel = document.querySelector(".file-label");

const onFileSelected = (file) => {
    if (!file) {
        previewSection.style.display = "none";
        return;
    }

    preview.src = URL.createObjectURL(file);
    previewCaption.textContent = `Preview: ${file.name}`;
    previewSection.style.display = "grid";
};

// Handle file input change
imageInput.addEventListener("change", () => {
    const file = imageInput.files[0];
    onFileSelected(file);
});

// Drag and drop functionality
fileLabel.addEventListener("dragover", (e) => {
    e.preventDefault();
    fileLabel.classList.add("drag-over");
});

fileLabel.addEventListener("dragleave", () => {
    fileLabel.classList.remove("drag-over");
});

fileLabel.addEventListener("drop", (e) => {
    e.preventDefault();
    fileLabel.classList.remove("drag-over");
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        imageInput.files = files;
        const event = new Event("change", { bubbles: true });
        imageInput.dispatchEvent(event);
    }
});

// Form submission
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const file = imageInput.files[0];

    if (!file) return;

    const formData = new FormData();
    formData.append("file", file);

    result.innerHTML = '<div class="analyzing">🔍 Analyzing your plant...</div>';

    try {
        const response = await fetch("/predict", {
            method: "POST",
            body: formData
        });

        if (!response.ok) {
            throw new Error("Analysis failed");
        }

        const data = await response.json();
        const confidence = Math.min(data.confidence, 100);

        result.innerHTML = `
            <div class="result-card">
                <div class="result-label">Disease Detected</div>
                <div class="result-value">${data.disease}</div>
                <div class="result-label">Confidence Score</div>
                <div class="result-value" style="font-size: 1.5em; color: #667eea;">${confidence}%</div>
                <div class="confidence-bar">
                    <div class="confidence-fill" style="width: ${confidence}%"></div>
                </div>
            </div>
        `;
    } catch (error) {
        result.innerHTML = '<div class="result-card" style="border-left-color: #e74c3c;">❌ Error analyzing image. Please try again.</div>';
    }
});