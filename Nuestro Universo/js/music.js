// ======================
// MÚSICA ❤️
// ======================

let currentMusic = null;

const universeMusic = new Audio(
"assets/music/universo.mp3"
);

universeMusic.loop = true;


const historyMusic = new Audio(
"assets/music/fallin_all_in_you.mp3"
);

historyMusic.loop = true;


function stopMusic(){

    if(currentMusic){

        currentMusic.pause();

    }

}


function playUniverseMusic(){

    stopMusic();

    currentMusic = universeMusic;

    currentMusic.volume = 0.5;

    currentMusic.play();

}


function playHistoryMusic(){

    stopMusic();

    currentMusic = historyMusic;

    currentMusic.volume = 0.6;

    currentMusic.play();

}