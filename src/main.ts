import App from './app/app.ts';
import '../src/styles/style.scss';

const app = new App();
app.createMainPage();
window.addEventListener('unload', function () {
  const list = app.model.parseList();
  const contents = JSON.stringify(list);
  app.model.saveToLocalStorage('options', contents);
});

export { app };
