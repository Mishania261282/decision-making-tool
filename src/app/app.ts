import Model from './Model/model.ts';
import ModelPainting from './ModelPainting/model-painting.ts';
import GamePageView from './view/pages/game-page-view/game-page-view.ts';
import MainPageView from './view/pages/main-page-view/main-page-view.ts';
import WrongPageView from './view/pages/wrong-page-view/wrong-page-view.ts';
import type View from './view/view.ts';

export default class App {
  public model: Model;
  public modelPainting: ModelPainting;
  public mainPage: View;
  public gamePage: GamePageView;
  public wrongPage: WrongPageView;

  constructor() {
    this.model = new Model();
    this.modelPainting = new ModelPainting(this.model);
    this.mainPage = new MainPageView(this.model);
    this.gamePage = new GamePageView(this.model, this.modelPainting);
    this.wrongPage = new WrongPageView(this.model);
    this.enableRouteChange();
    // Закрытие модального - Клик на ESC
    document.addEventListener('keydown', (event: KeyboardEvent) => {
      if (event.code === 'Escape' && this.mainPage instanceof MainPageView) {
        this.mainPage.modalWindow?.buttonCancel?.getHtmlElement().click();
        document.body.style.overflow = `auto`;
      }
    });
  }

  public createMainPage(): void {
    document.body.innerHTML = '';
    const mainPage = this.mainPage.getHtmlElement();
    document.body.append(mainPage);
  }

  public createGamePage(): void {
    document.body.innerHTML = '';
    this.gamePage = new GamePageView(this.model, this.modelPainting);
    document.body.append(this.gamePage.getHtmlElement());
  }

  public createWrongPage(): void {
    document.body.innerHTML = '';
    document.body.append(this.wrongPage.getHtmlElement());
  }
  // функция роутинга запускаем её при формировании стартовой странички

  private enableRouteChange(): void {
    globalThis.addEventListener('hashchange', () => {
      this.routing();
    });
  }

  private routing(): void {
    const hash = globalThis.location.hash.slice(1);
    if (hash === '') {
      this.createMainPage();
    } else if (hash === 'decision-picker') {
      this.createGamePage();
    } else {
      this.createWrongPage();
    }
  }
}
