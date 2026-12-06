import { createBrowserUrlAdapter } from './urlAdapter';

function subscribeSpy(): { onChange: jest.Mock; unsubscribe: () => void } {
  const onChange = jest.fn();
  const unsubscribe = createBrowserUrlAdapter().subscribe(onChange);
  return { onChange, unsubscribe };
}

describe('createBrowserUrlAdapter.subscribe', () => {
  let cleanup: () => void = () => undefined;

  beforeEach(() => {
    window.history.replaceState(null, '', '/list');
  });

  afterEach(() => {
    cleanup();
  });

  it('with a router pushState to a new query, notifies the subscriber', () => {
    const { onChange, unsubscribe } = subscribeSpy();
    cleanup = unsubscribe;

    window.history.pushState(null, '', '/list?vs=review');

    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('with a router replaceState to a new query, notifies the subscriber', () => {
    const { onChange, unsubscribe } = subscribeSpy();
    cleanup = unsubscribe;

    window.history.replaceState(null, '', '/list?page=2');

    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('with a navigation that keeps the query, does not notify', () => {
    const { onChange, unsubscribe } = subscribeSpy();
    cleanup = unsubscribe;

    window.history.pushState(null, '', '/other');

    expect(onChange).not.toHaveBeenCalled();
  });

  it('with a back navigation, notifies the subscriber', () => {
    const { onChange, unsubscribe } = subscribeSpy();
    cleanup = unsubscribe;

    window.dispatchEvent(new PopStateEvent('popstate'));

    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it('after unsubscribe, does not notify on navigation', () => {
    const { onChange, unsubscribe } = subscribeSpy();
    unsubscribe();

    window.history.pushState(null, '', '/list?vs=review');

    expect(onChange).not.toHaveBeenCalled();
  });

  it('with two adapters created, notifies each subscriber once per navigation', () => {
    const first = subscribeSpy();
    const second = subscribeSpy();
    cleanup = () => {
      first.unsubscribe();
      second.unsubscribe();
    };

    window.history.pushState(null, '', '/list?vs=review');

    expect([first.onChange.mock.calls.length, second.onChange.mock.calls.length]).toEqual([1, 1]);
  });
});
