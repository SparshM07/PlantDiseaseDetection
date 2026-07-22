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

    result.innerHTML = `
        <div class="analyzing-card">
            <div class="spinner"></div>
            <p>Analyzing plant leaf health & diagnosing symptoms...</p>
        </div>
    `;

    try {
        const response = await fetch("/predict", {
            method: "POST",
            body: formData
        });

        if (!response.ok) {
            const errData = await response.json().catch(() => ({}));
            throw new Error(errData.detail || "Analysis failed");
        }

        const data = await response.json();
        const confidence = Math.min(data.confidence, 100);
        const isHealthy = data.is_healthy;
        const info = data.info || {};

        let preventionHTML = '';
        if (info.prevention && info.prevention.length > 0) {
            preventionHTML = `
                <div class="advice-block prevention-block">
                    <h3>🛡️ Prevention Guidelines</h3>
                    <ul>
                        ${info.prevention.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        let treatmentHTML = '';
        if (info.treatment && info.treatment.length > 0) {
            treatmentHTML = `
                <div class="advice-block treatment-block">
                    <h3>💊 Recommended Action & Remedies</h3>
                    <ul>
                        ${info.treatment.map(item => `<li>${item}</li>`).join('')}
                    </ul>
                </div>
            `;
        }

        let detailsSection = '';
        if (info.description || info.causes) {
            detailsSection = `
                <div class="info-details-grid">
                    ${info.description ? `
                        <div class="detail-card">
                            <span class="detail-icon">📖</span>
                            <div>
                                <h4>Symptoms & Overview</h4>
                                <p>${info.description}</p>
                            </div>
                        </div>
                    ` : ''}
                    ${info.causes ? `
                        <div class="detail-card">
                            <span class="detail-icon">🔬</span>
                            <div>
                                <h4>Root Cause & Conditions</h4>
                                <p>${info.causes}</p>
                            </div>
                        </div>
                    ` : ''}
                </div>
            `;
        }

        result.innerHTML = `
            <div class="result-wrapper ${isHealthy ? 'healthy-wrapper' : 'disease-wrapper'}">
                <div class="result-header">
                    <div class="status-badge ${isHealthy ? 'badge-healthy' : 'badge-disease'}">
                        ${isHealthy ? '🌿 Healthy Plant' : '⚠️ Action Required'}
                    </div>
                    <div class="crop-tag">${info.crop || 'Plant Leaf'} • ${info.type || 'Diagnosis'}</div>
                </div>

                <div class="result-title-row">
                    <div>
                        <h2 class="detected-name">${data.disease}</h2>
                        <span class="raw-tag">System Identifier: ${data.raw_disease}</span>
                    </div>
                    <div class="confidence-box">
                        <span class="conf-score">${confidence}%</span>
                        <span class="conf-label">Confidence</span>
                    </div>
                </div>

                <div class="confidence-bar-container">
                    <div class="confidence-bar-fill" style="width: ${confidence}%;"></div>
                </div>

                ${detailsSection}

                <div class="advice-grid">
                    ${preventionHTML}
                    ${treatmentHTML}
                </div>
            </div>
        `;

        result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

    } catch (error) {
        result.innerHTML = `
            <div class="error-card">
                <span class="error-icon">❌</span>
                <div>
                    <h4>Diagnosis Error</h4>
                    <p>${error.message || 'Error processing image. Please try again with a clear leaf photo.'}</p>
                </div>
            </div>
        `;
    }
});