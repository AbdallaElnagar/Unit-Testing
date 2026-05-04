import { range, Subject, Observer } from '../patterns';


describe('range generator', () => {
    it('generates a sequence with default step of 1', () => {
        expect([...range(0, 5)]).toEqual([0, 1, 2, 3, 4]);
    });

    it('generates a sequence with a custom positive step', () => {
        expect([...range(0, 10, 2)]).toEqual([0, 2, 4, 6, 8]);
    });

    it('generates a sequence with step 3', () => {
        expect([...range(0, 9, 3)]).toEqual([0, 3, 6]);
    });

    it('generates a descending sequence with a negative step', () => {
        expect([...range(10, 0, -2)]).toEqual([10, 8, 6, 4, 2]);
    });

    it('generates a single-element range', () => {
        expect([...range(5, 6)]).toEqual([5]);
    });

    it('returns an empty sequence when start equals end', () => {
        expect([...range(5, 5)]).toEqual([]);
    });

    it('returns an empty sequence when start > end with positive step', () => {
        expect([...range(10, 5)]).toEqual([]);
    });

    it('returns an empty sequence when start < end with negative step', () => {
        expect([...range(0, 10, -1)]).toEqual([]);
    });

    it('throws an error when step is 0', () => {
        expect(() => [...range(0, 10, 0)]).toThrow('Step cannot be zero');
    });

    it('works lazily — can be iterated with for...of', () => {
        const results: number[] = [];
        for (const n of range(1, 4)) {
            results.push(n);
        }
        expect(results).toEqual([1, 2, 3]);
    });

    it('handles negative start and end values', () => {
        expect([...range(-5, 0)]).toEqual([-5, -4, -3, -2, -1]);
    });
});


class TestObserver<T> implements Observer<T> {
    public receivedStates: T[] = [];

    update(state: T): void {
        this.receivedStates.push(state);
    }
}

describe('Subject (Observer Pattern)', () => {
    it('initialises with the provided state', () => {
        const subject = new Subject<number>(42);
        expect(subject.getState()).toBe(42);
    });

    it('notifies a subscribed observer when state changes', () => {
        const subject = new Subject<number>(0);
        const observer = new TestObserver<number>();

        subject.subscribe(observer);
        subject.setState(1);

        expect(observer.receivedStates).toEqual([1]);
    });

    it('notifies multiple observers', () => {
        const subject = new Subject<string>('initial');
        const obs1 = new TestObserver<string>();
        const obs2 = new TestObserver<string>();

        subject.subscribe(obs1);
        subject.subscribe(obs2);
        subject.setState('updated');

        expect(obs1.receivedStates).toEqual(['updated']);
        expect(obs2.receivedStates).toEqual(['updated']);
    });

    it('does not notify an observer after it has been unsubscribed', () => {
        const subject = new Subject<number>(0);
        const observer = new TestObserver<number>();

        subject.subscribe(observer);
        subject.setState(1);
        subject.unsubscribe(observer);
        subject.setState(2);

        // Only the first update should have been received
        expect(observer.receivedStates).toEqual([1]);
    });

    it('ignores duplicate subscriptions', () => {
        const subject = new Subject<number>(0);
        const observer = new TestObserver<number>();

        subject.subscribe(observer);
        subject.subscribe(observer); // duplicate — should be ignored
        subject.setState(99);

        // Observer should only be called once despite two subscribe calls
        expect(observer.receivedStates).toHaveLength(1);
        expect(observer.receivedStates[0]).toBe(99);
    });

    it('handles unsubscribing an observer that was never subscribed', () => {
        const subject = new Subject<number>(0);
        const observer = new TestObserver<number>();

        // Should not throw
        expect(() => subject.unsubscribe(observer)).not.toThrow();
    });

    it('delivers multiple sequential state changes in order', () => {
        const subject = new Subject<number>(0);
        const observer = new TestObserver<number>();

        subject.subscribe(observer);
        subject.setState(10);
        subject.setState(20);
        subject.setState(30);

        expect(observer.receivedStates).toEqual([10, 20, 30]);
    });

    it('works with complex object state', () => {
        interface AppState {
            count: number;
            label: string;
        }

        const subject = new Subject<AppState>({ count: 0, label: 'init' });
        const observer = new TestObserver<AppState>();

        subject.subscribe(observer);
        subject.setState({ count: 1, label: 'updated' });

        expect(observer.receivedStates[0]).toEqual({ count: 1, label: 'updated' });
    });

    it('getState reflects the latest state after multiple updates', () => {
        const subject = new Subject<number>(0);
        subject.setState(5);
        subject.setState(10);
        expect(subject.getState()).toBe(10);
    });
});
