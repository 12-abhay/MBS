const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const seekBar = document.getElementById("seek");
const volumeBar = document.getElementById("volume");
const trackTitle = document.getElementById("track-title");
const trackArt = document.getElementById("track-art");
const trackArtist = document.getElementById("track-artist");

let playlist = Array.from(document.querySelectorAll(".album"));
let currentTrack = 0;
let isPlaying = false;

function loadTrack(index) {
    let album = playlist[index];
    let src = album.getAttribute("data-src");
    let name = album.querySelector("p").textContent;
    trackTitle.textContent = name;
    trackArtist.textContent = "Darshan Raval";
    trackArt.src = album.querySelector("img").src;
    audio.src = src;
    isPlaying = false;
    updatePlayButton();
}

function playPause() {
    if (!isPlaying) {
        audio.play();
        isPlaying = true;
    } else {
        audio.pause();
        isPlaying = false;
    }

    updatePlayButton();
}


function playTrack() {
    if (audio.paused){
        audio.play();
        playBtn.textContent = "⏸️";
    }else {
        audio.pause();
        playBtn.textContent = "▶️";
    }
}

function next () {
    currentTrack = (currentTrack + 1) % playlist.length;
    loadTrack(currentTrack);
    playPause();
}

function prev() {
    currentTrack = (currentTrack - 1 +  playlist.length) % playlist.length;
    loadTrack(currentTrack);
    playPause();
}

function updatePlayButton() {
    playBtn.textContent = isPlaying ? "⏸️" : "▶️";
}

playBtn.addEventListener("click", playPause);

audio.ontimeupdate = () => {
    if (!isNaN(audio.duration)) {
    seekBar.value = (audio.currentTime / audio.duration)* 100 || 0;
}
};

audio.onended = () => {
    isPlaying = false;
    updatePlayButton();
};

seekBar.oninout = () => {
    audio.currentTime = (seekBar.value / 100) * audio.duration;   
};

volumeBar.oninput = () => {
    audio.volume = volumeBar.value;
};

playBtn.onclick = playPause;
nextBtn.onclick = next;
prevBtn.onclick = prev;

playlist.forEach((album,idx) => {
    album.addEventListener("click", () => {
        currentTrack = idx;
        loadTrack(currentTrack);
        playPause();
    });
});


// load first track initially 
loadTrack(currentTrack);


