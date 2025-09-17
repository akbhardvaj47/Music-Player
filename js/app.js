let audio = document.querySelector('#audio');
let title = document.querySelector('#title');
let artist = document.querySelector('.song-artist');
let img = document.querySelector('#img');
let btn_play = document.querySelector('.btn-play');
let nextBtn = document.querySelector('#next');
let prevBtn = document.querySelector('#prev');
let togglePlaylistBtn = document.querySelector('#togglePlaylist');
let playList = document.querySelector('#playlist');
let playlistContainer = document.querySelector('.playlist-container');
let progress = document.querySelector('#progressBar');
let closeBtn = document.querySelector('.close-btn');

let songList = [
    {
        title: "Tum Hi Ho",
        artist: "Arijit Singh",
        album: "./img/1.jpg",
        description: "A romantic ballad from the movie Aashiqui 2 (2013), sung soulfully by Arijit Singh.",
        audio: "./audio/Tum_hi_ho_airijit_singh.mp3"
    },
    {
        title: "Azul",
        artist: "Guru Randhawa",
        album: "./img/4.jpg",
        description: "‘Azul’ is a vibrant Punjabi song by Guru Randhawa with a Latin fusion vibe.",
        audio: "./audio/Azul_Guru_Randhawa.mp3"
    },
    {
        title: "Mehendi Wale Haath",
        artist: "Guru Randhawa",
        album: "./img/2.jpg",
        description: "A heartfelt single by Guru Randhawa, depicting the pain of separation.",
        audio: "./audio/Mehandi_wale_hath.mp3"
    },
    {
        title: "Barbaad",
        artist: "Jubin Neutiyal",
        album: "./img/3.jpg",
        description: "‘Barbaad’ is an emotional track sung by Arijit Singh from the movie 'Love Hostel'.",
        audio: "./audio/Barbaad_Jubin_Neutiyal.mp3"
    },
];

let currentIndex = 0;

//  update song information
const updateSong = () => {
    const song = songList[currentIndex];
    audio.src = song.audio;
    title.innerHTML = song.title;
    img.src = song.album;
    artist.innerHTML = song.artist;
    btn_play.innerHTML = `<i class="bi bi-play-fill"></i>`;
};

// Play or pause function
const playPause = () => {
    if (audio.paused) {
        audio.play();
        btn_play.innerHTML = `<i class="bi bi-pause-fill"></i>`;
        document.querySelector('#img').classList.add('spin-img')
    } else {
        audio.pause();
        btn_play.innerHTML = `<i class="bi bi-play-fill"></i>`;
        document.querySelector('#img').classList.remove('spin-img')

    }
};

// Change to next song
const nextSong = () => {
    currentIndex++;
    if (currentIndex >= songList.length) { currentIndex = 0; }
    updateSong();
    playPause()
};

// Change to previous song 
const prevSong = () => {
    currentIndex--;
    if (currentIndex < 0) { currentIndex = songList.length - 1; }
    updateSong();
    playPause()
};

// Volume control
document.querySelector('.volume-slider').addEventListener('input', (e) => {
    audio.volume = e.target.value / 100;
});

const progressBar = document.getElementById('progressBar');
audio.addEventListener('timeupdate', () => {
    const duration = audio.duration;
    const currentTime = audio.currentTime;

    if (duration > 0) {
        const progressPercent = (currentTime / duration) * 100;
        progressBar.style.width = `${progressPercent}%`;
    }
});

// Function to show all songs in a list
const allSongs = () => {
    playList.innerHTML = ''; // Clear the list

    songList.forEach((song, index) => {
        const li = document.createElement('li');
        li.classList.add(
            'list-group-item',
            'd-flex',
            'align-items-center',
            'gap-3',
            'mb-2',
            'cursor-pointer'
        );

        li.innerHTML = `
      <img src="${song.album}" alt="${song.title}" class="rounded" style="width: 50px; height: 50px; object-fit: cover;">
      <div class="song-details">
        <div class="fw-bold">${song.title}</div>
        <div class="small">${song.description}</div>
      </div>
    `;

        li.addEventListener('click', () => {
            currentIndex = index;
            updateSong();
            audio.play();
            btn_play.innerHTML = `<i class="bi bi-pause-fill"></i>`;

            const allListItems = playList.querySelectorAll('li');
            allListItems.forEach(item => item.classList.remove('bg-secondary'));

            li.classList.add('bg-secondary');
        });

        playList.appendChild(li);
    });
};



// Toggle button for list of songs
const togglePlayList = () => {
    if (playlistContainer.classList.contains('d-none')) {
        playList.classList.remove('d-none');
        allSongs()
        playlistContainer.classList.remove('d-none')
    } else {
        playList.classList.add('d-none');
    }
}


closeBtn.addEventListener('click', () => {
    playlistContainer.classList.add('d-none')
});

// Initial UI setup on page load
updateSong();

// Event listeners
btn_play.addEventListener('click', playPause);
nextBtn.addEventListener('click', nextSong);
prevBtn.addEventListener('click', prevSong);
togglePlaylistBtn.addEventListener('click', togglePlayList);
