interface TitledNode {
  setAttribute: (name: string, value: string) => void;
}

function isTitledNode(node: unknown): node is TitledNode {
  return typeof node === 'object' && node !== null && typeof (node as Partial<TitledNode>).setAttribute === 'function';
}

/** A ref that puts the full text of a cut label or cell in its web `title`, so the cut text is still readable. */
export function titleRef(text: string): (node: unknown) => void {
  return (node: unknown): void => {
    if (isTitledNode(node)) node.setAttribute('title', text);
  };
}
