import type ButtonView from './components/button/button.ts';
import Model from './Model/model.ts';
import isExist from './utils/is-exist.ts';
import ModalWindowView from './view/modalWindow/modal-window.ts';
import GamePageView from './view/pages/game-page-view/game-page-view.ts';
import MainPageView from './view/pages/main-page-view/main-page-view.ts';
import type View from './view/view.ts';

export default class App {
  public model: Model;
  public mainPage: View;
  public modalWindow: ModalWindowView;
  public gamePage: GamePageView;

  constructor() {
    this.model = new Model();
    this.modalWindow = new ModalWindowView();
    this.mainPage = new MainPageView(this.model, this.modalWindow);
    this.gamePage = new GamePageView(this.model);
  }

  public createMainPage(): void {
    document.body.innerHTML = '';
    document.body.append(this.mainPage.getHtmlElement(), this.modalWindow.getHtmlElement());
    this.enableRouteChange();
  }

  public createGamePage(): void {
    document.body.innerHTML = '';
    document.body.append(this.gamePage.getHtmlElement());
  }
  // TODO функция роутинга запускаем её при формировании стартовой странички

  private enableRouteChange(): void {
    let startButton: ButtonView | undefined;
    if (this.mainPage instanceof MainPageView) {
      startButton = this.mainPage.buttonStart;
      console.log(startButton);
    }
    let backButton: ButtonView | undefined;
    if (this.gamePage instanceof GamePageView) {
      backButton = this.gamePage.buttonBack;
      console.log(backButton);
    }
    const event = new Event('click');
    globalThis.addEventListener('hashchange', () => {
      const hash = globalThis.location.hash.slice(1);
      console.log(hash);
      if (hash === '') {
        const button = isExist(backButton);
        button.getHtmlElement().dispatchEvent(event);
      } else if (hash === 'decision-picker') {
        const button = isExist(startButton);
        button.getHtmlElement().dispatchEvent(event);
      }
    });
  }
}
