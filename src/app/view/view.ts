import type { ElementParameters } from '../models/types/parameters.ts';
import ElementCreator from '../utils/element-creator/element-creator.ts';

export default abstract class View {
  public elementCreator: ElementCreator;
  // elementHtml: HTMLElement;

  public params: ElementParameters;

  constructor(parameters: ElementParameters) {
    this.params = parameters;
    this.elementCreator = this.createView();
  }

  public createView(): ElementCreator {
    const elementCreator = new ElementCreator(this.params);

    return elementCreator;
  }

  public getHtmlElement(): HTMLElement {
    return this.elementCreator.getElement();
  }
}
