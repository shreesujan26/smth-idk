const websiteData = {
    moods: [
        { name: 'happy', label: 'Happy', icon: '☀️', video: 'videos/happy.mp4' },
        { name: 'sad', label: 'Sad', icon: '🌧️', video: 'videos/sad.mp4' },
        { name: 'angry', label: 'Angry', icon: '😡', video: 'videos/angry.mp4' },
        { name: 'relaxed', label: 'Relaxed', icon: '🧘', video: 'videos/relaxed.mp4' },
        { name: 'romantic', label: 'Romantic', icon: '❤️', video: 'videos/romantic.mp4' },
        { name: 'energetic', label: 'Energetic', icon: '⚡️', video: 'videos/energetic.mp4' },
        { name: 'motivated', label: 'Motivated', icon: '💪', video: 'videos/motivated.mp4' },
    ],
    styles: {
        happy: [
            { name: 'Pop', description: 'Uplifting tunes with catchy melodies.' },
            { name: 'Funk', description: 'Groovy bass lines and rhythmic brass.' },
            { name: 'EDM', description: 'Electronic beats and high-energy synths.' },
        ],
        sad: [
            { name: 'Lo-Fi', description: 'Relaxed beats with a nostalgic feel.' },
            { name: 'Acoustic', description: 'Minimal instrumentation, focusing on raw emotion.' },
            { name: 'Emo-Rock', description: 'Powerful, emotional rock with introspective lyrics.' },
        ],
        angry: [
            { name: 'Metal', description: 'Heavy guitar riffs and aggressive rhythms.' },
            { name: 'Hard Rock', description: 'Loud guitars and powerful vocals.' },
            { name: 'Industrial EDM', description: 'Gritty electronic sounds and driving, mechanical beats.' },
        ],
        relaxed: [
            { name: 'Chill Lo-Fi', description: 'Mellow, calm beats perfect for unwinding.' },
            { name: 'Ambient', description: 'Atmospheric soundscapes and gentle textures.' },
            { name: 'Smooth Jazz', description: 'Polished melodies with a soft, sophisticated groove.' },
        ],
        romantic: [
            { name: 'R&B', description: 'Soulful vocals over smooth, rhythmic beats.' },
            { name: 'Acoustic Love Ballad', description: 'Heartfelt songs with stripped-down, acoustic arrangements.' },
            { name: 'Pop Ballad', description: 'Epic, sentimental songs with lush production.' },
        ],
        energetic: [
            { name: 'Techno', description: 'Repetitive beats and driving, hypnotic rhythms.' },
            { name: 'Drum and Bass', description: 'Fast-paced breakbeats and deep bass lines.' },
            { name: 'Punk Rock', description: 'Fast, loud, and raw three-chord anthems.' },
        ],
        motivated: [
            { name: 'Rap', description: 'Punchy rhythms and lyrical storytelling.' },
            { name: 'Rock', description: 'Powerful guitars and a rebellious spirit.' },
            { name: 'Hip-Hop', description: 'Head-nodding beats and confident rhymes.' },
        ],
    },
    songs: {
        'Pop': [
            { title: 'Golden Days', artist: 'Sunburst', tempo: '128 BPM', lyrics: 'The sun is shining, the day is bright...', audio: 'music/happy/pop-1.mp3' },
            { title: 'Feel the Beat', artist: 'Aria', tempo: '120 BPM', lyrics: 'Feel the rhythm, feel the glow...', audio: 'music/happy/pop-2.mp3' },
            { title: 'On Top of the World', artist: 'The Climbers', tempo: '135 BPM', lyrics: 'Nothing can stop us now...', audio: 'music/happy/pop-3.mp3' },
            { title: 'Fly Away', artist: 'Skyline', tempo: '115 BPM', lyrics: 'Wings of joy, take us so high...', audio: 'music/happy/pop-4.mp3' },
        ],
        // ... and so on for all 21 styles.
    }
};