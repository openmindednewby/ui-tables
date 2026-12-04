const MAX_LENGTH = 60;
const ELLIPSIS = '…';

/** A stored value that is no option, as chip text: cut to 60 characters with an ellipsis. */
export function storedText(value: string): string {
  const characters = [...value];
  return characters.length > MAX_LENGTH ? `${characters.slice(0, MAX_LENGTH - 1).join('')}${ELLIPSIS}` : value;
}
