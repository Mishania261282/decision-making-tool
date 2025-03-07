import View from '../view.ts';
import type ElementCreator from '../../utils/element-creator/element-creator.ts';
import type { ElementParameters } from '../../models/types/parameters.ts';
import './style.scss';

export default class ListOptionsView extends View {
  public options: ElementCreator[];
  constructor(options: ElementCreator[]) {
    const parameters: ElementParameters = {
      tag: 'ul',
      classNames: ['list'],
    };
    super(parameters);
    this.options = options;
    this.setContent(this.options);
  }

  public setContent(content: ElementCreator[]): void {
    this.elementCreator.addInnerElement(content);
  }
}
