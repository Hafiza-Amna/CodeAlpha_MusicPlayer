    // --- Your 2 Songs ---
// Folder: task04/songs/

let songs = [
    "songs/song1.mpeg",
    "songs/song2.mpeg"
];

let index = 0;

// Get HTML elements
let audio = document.getElementById("audio");
let title = document.getElementById("title");

// Load any song
function loadSong(i) {
    audio.src = songs[i];
    title.innerText = songs[i].split("/")[1]; 
}

// Play / Pause
function playPause() {
    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
}

// Next Song
function nextSong() {
    index++;
    if (index >= songs.length) index = 0;
    loadSong(index);
    audio.play();
}

// Previous Song
function prevSong() {
    index--;
    if (index < 0) index = songs.length - 1;
    loadSong(index);
    audio.play();
}

// Load first song when page opens
loadSong(index);
