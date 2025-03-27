import type { ElementAttributes } from '../../models/types/attributes.ts';
import type { ElementParameters } from '../../models/types/parameters.ts';

export default class ElementCreator {
  public element: HTMLElement;

  constructor(parameters: ElementParameters) {
    this.element = document.createElement(parameters.tag);
    this.createElement(parameters);
  }

  public createElement({ classNames, attributes, textContent, callback }: ElementParameters): void {
    this.setCssClasses(classNames);
    if (textContent) this.setTextContent(textContent);
    if (callback) this.setCallback(callback);
    if (attributes) this.setAttributes(attributes);
  }

  public setCssClasses(cssClasses: string[]): void {
    cssClasses.forEach((className) => {
      this.element.classList.add(className);
    });
  }

  public setAttributes(attribute: ElementAttributes): void {
    Object.entries(attribute).forEach((item) => {
      this.element.setAttribute(item[0], String(item[1]));
    });
  }

  public setTextContent(text: string): void {
    this.element.textContent = text;
  }

  public setTextHtml(text: string): void {
    this.element.innerHTML = text;
  }

  public setCallback(callback: (event: Event) => void): void {
    this.element.addEventListener('click', (event: Event) => {
      callback(event);
    });
  }

  public getElement(): HTMLElement {
    return this.element;
  }

  public addInnerElement(elements: HTMLElement[] | ElementCreator[]): void {
    for (const element of elements) {
      if (element instanceof ElementCreator) {
        this.element.append(element.getElement());
      } else {
        this.element.append(element);
      }
    }
  }

  public deleteChildrenElement(): void {
    this.element.innerHTML = '';
  }
  public deleteElement(): void {
    this.element.remove();
  }
}
