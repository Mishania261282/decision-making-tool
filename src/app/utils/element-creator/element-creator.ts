import type { ElementAttributes } from '../../models/types/attributes.ts';
import type { ElementParameters } from '../../models/types/parameters.ts';
import isExist from '../is-exist.ts';

export default class ElementCreator {
  public element: HTMLElement | null;

  constructor(parameters: ElementParameters) {
    this.element = null;
    this.createElement(parameters);
  }

  public createElement(parameters: ElementParameters): void {
    this.element = document.createElement(parameters.tag);
    this.setCssClasses(parameters.classNames);
    if (parameters.textContent) this.setTextContent(isExist(parameters.textContent));
    if (parameters.callback) this.setCallback(isExist(parameters.callback));
    if (parameters.attributes) this.setAttributes(isExist(parameters.attributes));
  }

  public setCssClasses(cssClasses: string[]): void {
    cssClasses.forEach((className) => {
      isExist(this.element).classList.add(className);
    });
  }

  public setAttributes(attribute: ElementAttributes): void {
    Object.entries(attribute).forEach((item) => {
      isExist(this.element).setAttribute(item[0], String(item[1]));
    });
  }

  public setTextContent(text: string): void {
    isExist(this.element).textContent = text;
  }

  public setTextHtml(text: string): void {
    isExist(this.element).innerHTML = text;
  }

  public setCallback(callback: (event: Event) => void): void {
    isExist(this.element).addEventListener('click', (event: Event) => {
      callback(event);
    });
  }

  public getElement(): HTMLElement {
    return isExist(this.element);
  }

  public addInnerElement(elements: HTMLElement[] | ElementCreator[]): void {
    if (Array.isArray(elements)) {
      for (const element of elements) {
        if (element instanceof ElementCreator) {
          isExist(this.element).append(element.getElement());
        } else {
          isExist(this.element).append(element);
        }
      }
    }
  }

  public deleteChildrenElement(): void {
    isExist(this.element).innerHTML = '';
  }
  public deleteElement(): void {
    isExist(this.element).remove();
  }
}
