import View from '../view.ts';
import type ElementCreator from '../../utils/element-creator/element-creator.ts';
import type { ElementParameters } from '../../models/types/parameters.ts';
import './style.scss';
import type Model from '../../Model/model.ts';

export default class ListOptionsView extends View {
  constructor(model: Model) {
    const parameters: ElementParameters = {
      tag: 'ul',
      classNames: ['list'],
    };
    super(parameters);
    this.setContent(model.options);
  }

  public setContent(content: ElementCreator[]): void {
    this.elementCreator.addInnerElement(content);
  }
}
