import isExist from '../../app/utils/is-exist';

const audio = new Audio();
const sound = {
  audio: audio,
  isSound: JSON.parse(isExist(localStorage.getItem('isSound'))) ?? true,

  soundPlay: (): void => {
    if (sound.isSound) {
      sound.audio.src = `./src/app/view/pages/game-page-view/sound.mp3`;
      void audio.play();
    }
  },
};

export default sound;
