import Player from '@vimeo/player';
import throttle from 'lodash.throttle';
import '../css/styles.css';

const iframe = document.querySelector('#vimeo-player');
const player = new Player(iframe);
const STORAGE_KEY = 'videoplayer-current-time';

const savedTime = localStorage.getItem(STORAGE_KEY);

if (savedTime !== null) {
  player.setCurrentTime(Number(savedTime)).catch(error => {
    console.error('Video time could not be restored:', error);
  });
}

player.on(
  'timeupdate',
  throttle(({ seconds }) => {
    localStorage.setItem(STORAGE_KEY, seconds);
  }, 1000)
);