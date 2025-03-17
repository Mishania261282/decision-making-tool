const audio = new Audio();
const value = localStorage.getItem('isSound');

const sound = {
  audio: audio,
  isSound: value ? JSON.parse(value) : true,

  soundPlay: (): void => {
    if (sound.isSound) {
      sound.audio.src = `./public/sound.mp3`;
      void audio.play();
    }
  },
};

export default sound;
