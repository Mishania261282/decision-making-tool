import View from '../view.ts';
import type ElementCreator from '../../utils/element-creator/element-creator.ts';
import type { ElementParameters } from '../../models/types/parameters.ts';
import Options from './options.ts';
import './style.scss';

export default class ListOptionsView extends View {
  public options: ElementCreator[];
  constructor() {
    const parameters: ElementParameters = {
      tag: 'ul',
      classNames: ['list'],
    };
    super(parameters);
    this.options = new Options().arrayElements;
    this.setContent(this.options);
  }

  public setContent(content: ElementCreator[]): void {
    this.elementCreator.addInnerElement(content);
  }
}
