import App from './app/app.ts';
import '../src/styles/style.scss';

const app = new App();
const hash = globalThis.location.hash.slice(1);
if (hash === '') {
  app.createMainPage();
} else if (hash === 'decision-picker') {
  app.createGamePage();
} else {
  app.createWrongPage();
}

window.addEventListener('unload', function () {
  const list = app.model.parseList();
  const contents = JSON.stringify(list);
  app.model.saveToLocalStorage('options', contents);
});

export { app };
