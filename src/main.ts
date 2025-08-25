import App from './app/app.ts';
import '../src/styles/style.scss';
import { Routing } from './app/Routing/routing.ts';

const app = new App();
const rout = new Routing();
rout.getRoute();
rout.enableRouteChange();

window.addEventListener('unload', function () {
  const list = app.model.parseList();
  const contents = JSON.stringify(list);
  app.model.saveToLocalStorage('options', contents);
});

export { app, rout };
