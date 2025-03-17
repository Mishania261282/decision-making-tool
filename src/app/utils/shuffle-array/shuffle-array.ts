import type { Option } from '../../models/types/option';
function shuffle(array: Option[]): void {
  array.sort(() => Math.random() - 0.5);
}
export default shuffle;
