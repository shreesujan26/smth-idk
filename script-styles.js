document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const selectedMood = params.get('mood');

    if (!selectedMood) {
        window.location.href = 'index.html';
        return;
    }

    const moodData = websiteData.moods.find(m => m.name === selectedMood);
    const backgroundVideo = document.getElementById('background-video');
    backgroundVideo.querySelector('source').src = moodData.video;
    backgroundVideo.load();
    backgroundVideo.play();

    document.getElementById('style-title').textContent = `${moodData.label} Vibe`;
    const styleGrid = document.getElementById('style-grid');

    const styles = websiteData.styles[selectedMood];
    if (styles) {
        styles.forEach(style => {
            const styleCard = document.createElement('a');
            styleCard.className = 'style-card';
            styleCard.href = `player.html?mood=${selectedMood}&style=${style.name}`;
            styleCard.dataset.style = style.name;
            styleCard.innerHTML = `<h3>${style.name}</h3><p>${style.description}</p>`;
            styleGrid.appendChild(styleCard);
        });
    }
});