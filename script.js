
let current = 0;
const sections = document.querySelectorAll('.section');
const backgroundMusic = document.getElementById('background-music');
const jolyneTheme = document.getElementById('jolyne-theme');

// Play background music on load
window.onload = () => {
    backgroundMusic.play();
    showSection(0);
};

// Show a section by index
function showSection(index) {
    sections.forEach((section, i) => {
        section.classList.toggle('active', i === index);
    });
    current = index;
    if (current === sections.length - 1) {
        backgroundMusic.pause();
        jolyneTheme.play();
    } else {
        jolyneTheme.pause();
    }
}

// Simple navigation through sections every 4 seconds
setInterval(() => {
    let next = (current + 1) % sections.length;
    showSection(next);
}, 4000);

// Play audio moments
function playMoment(id) {
    const audios = ['laugh', 'scream', 'singing'].map(x => document.getElementById(x));
    audios.forEach(audio => audio.pause());
    backgroundMusic.pause();
    const audio = document.getElementById(id);
    audio.currentTime = 0;
    audio.play();
    audio.onended = () => {
        backgroundMusic.play();
    };
}
