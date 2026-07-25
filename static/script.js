const form = document.getElementById('uploadForm');
const imageInput = document.getElementById('imageInput');
const preview = document.getElementById('preview');
const previewSection = document.getElementById('previewSection');
const previewCaption = document.getElementById('previewCaption');
const result = document.getElementById('result');
const fileLabel = document.querySelector('.file-label');
const submitButton = form.querySelector('button[type="submit"]');
const changeImage = document.getElementById('changeImage');
let previewUrl = null;

const escapeHTML = (value = '') => String(value).replace(/[&<>'"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' })[char]);
const listItems = (items = []) => items.map(item => `<li>${escapeHTML(item)}</li>`).join('');

function onFileSelected(file) {
    if (!file) { previewSection.hidden = true; return; }
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = URL.createObjectURL(file);
    preview.src = previewUrl;
    previewCaption.textContent = file.name;
    previewSection.hidden = false;
    result.innerHTML = '';
}

imageInput.addEventListener('change', () => onFileSelected(imageInput.files[0]));
changeImage.addEventListener('click', () => imageInput.click());
['dragenter', 'dragover'].forEach(event => fileLabel.addEventListener(event, e => { e.preventDefault(); fileLabel.classList.add('drag-over'); }));
['dragleave', 'drop'].forEach(event => fileLabel.addEventListener(event, e => { e.preventDefault(); fileLabel.classList.remove('drag-over'); }));
fileLabel.addEventListener('drop', e => {
    const file = [...e.dataTransfer.files].find(item => item.type.startsWith('image/'));
    if (!file) return;
    const transfer = new DataTransfer(); transfer.items.add(file); imageInput.files = transfer.files;
    onFileSelected(file);
});

form.addEventListener('submit', async event => {
    event.preventDefault();
    const file = imageInput.files[0];
    if (!file) { imageInput.click(); return; }
    const formData = new FormData(); formData.append('file', file);
    submitButton.disabled = true;
    submitButton.querySelector('span').textContent = 'Assessing…';
    result.innerHTML = `<div class="analyzing-card"><div class="spinner"></div><p>Looking closely at your leaf…</p></div>`;
    try {
        const response = await fetch('/predict', { method: 'POST', body: formData });
        if (!response.ok) { const error = await response.json().catch(() => ({})); throw new Error(error.detail || 'We could not complete this assessment.'); }
        const data = await response.json();
        const confidence = Math.max(0, Math.min(Number(data.confidence) || 0, 100));
        const info = data.info || {}; const healthy = Boolean(data.is_healthy);
        const details = [
            info.description && `<div class="detail-card"><div><h4>Symptoms & overview</h4><p>${escapeHTML(info.description)}</p></div></div>`,
            info.causes && `<div class="detail-card"><div><h4>Likely conditions</h4><p>${escapeHTML(info.causes)}</p></div></div>`
        ].filter(Boolean).join('');
        const advice = [
            info.prevention?.length && `<div class="advice-block prevention-block"><h3>Prevention</h3><ul>${listItems(info.prevention)}</ul></div>`,
            info.treatment?.length && `<div class="advice-block treatment-block"><h3>Recommended next steps</h3><ul>${listItems(info.treatment)}</ul></div>`
        ].filter(Boolean).join('');
        result.innerHTML = `<article class="result-wrapper ${healthy ? 'healthy-wrapper' : 'disease-wrapper'}">
            <div class="result-header"><span class="status-badge ${healthy ? 'badge-healthy' : 'badge-disease'}">${healthy ? 'Healthy plant' : 'Care recommended'}</span><span class="crop-tag">${escapeHTML(info.crop || 'Plant leaf')} · ${escapeHTML(info.type || 'Assessment')}</span></div>
            <div class="result-title-row"><div><h2 class="detected-name">${escapeHTML(data.disease || 'Assessment complete')}</h2><span class="raw-tag">Model result: ${escapeHTML(data.raw_disease || '—')}</span></div><div class="confidence-box"><span class="conf-score">${confidence.toFixed(1)}%</span><span class="conf-label">Confidence</span></div></div>
            <div class="confidence-bar-container"><div class="confidence-bar-fill" style="width:${confidence}%"></div></div>
            ${details ? `<div class="info-details-grid">${details}</div>` : ''}${advice ? `<div class="advice-grid">${advice}</div>` : ''}
        </article>`;
        result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } catch (error) {
        result.innerHTML = `<div class="error-card"><div><h4>Assessment unavailable</h4><p>${escapeHTML(error.message || 'Please try another clear plant photo.')}</p></div></div>`;
    } finally {
        submitButton.disabled = false;
        submitButton.querySelector('span').textContent = 'Analyze leaf';
    }
});
