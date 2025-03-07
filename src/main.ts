import Model from './app/Model/model.ts';
import App from './app/app.ts';
import '../src/styles/style.scss';

const model = new Model();

const app = new App(model);
app.createMainPage();

export { model };
