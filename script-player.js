document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const selectedMood = params.get('mood');
    const selectedStyle = params.get('style');

    if (!selectedMood || !selectedStyle) {
        window.location.href = 'index.html';
        return;
    }

    const moodData = websiteData.moods.find(m => m.name === selectedMood);
    const backgroundVideo = document.getElementById('background-video');
    backgroundVideo.querySelector('source').src = moodData.video;
    backgroundVideo.load();
    backgroundVideo.play();

    document.getElementById('player-title').textContent = `${moodData.label} Vibe`;
    document.getElementById('player-subtitle').textContent = `Style: ${selectedStyle}`;

    const songs = websiteData.songs[selectedStyle];
    const audioPlayer = document.getElementById('audio-player');
    const generateButton = document.getElementById('generate-button');
    const songTitle = document.getElementById('song-title');
    const songArtist = document.getElementById('song-artist');
    const songTempo = document.getElementById('song-tempo');
    const lyricsBox = document.getElementById('lyrics-box');

    function generateAndPlaySong() {
        if (!songs || songs.length === 0) {
            console.error('No songs found for this style.');
            songTitle.textContent = 'No songs available.';
            return;
        }

        const randomIndex = Math.floor(Math.random() * songs.length);
        const song = songs[randomIndex];

        audioPlayer.src = song.audio;
        audioPlayer.play();

        songTitle.textContent = song.title;
        songArtist.textContent = `Artist: ${song.artist}`;
        songTempo.textContent = `Tempo: ${song.tempo}`;
        lyricsBox.textContent = song.lyrics;

        generateButton.textContent = 'Play Next Song';
    }

    generateButton.addEventListener('click', generateAndPlaySong);
});