document.addEventListener('DOMContentLoaded', () => {
    const backgroundVideo = document.getElementById('background-video');
    const moodGrid = document.getElementById('mood-grid');

    websiteData.moods.forEach(mood => {
        const moodCard = document.createElement('a');
        moodCard.className = 'mood-card';
        moodCard.href = `styles.html?mood=${mood.name}`;
        moodCard.dataset.mood = mood.name;
        moodCard.innerHTML = `<p class="mood-icon">${mood.icon}</p><p>${mood.label}</p>`;
        moodGrid.appendChild(moodCard);

        moodCard.addEventListener('mouseenter', () => {
            backgroundVideo.style.opacity = 0;
            setTimeout(() => {
                backgroundVideo.querySelector('source').src = mood.video;
                backgroundVideo.load();
                backgroundVideo.play();
                backgroundVideo.style.opacity = 1;
            }, 500);
        });
    });
});