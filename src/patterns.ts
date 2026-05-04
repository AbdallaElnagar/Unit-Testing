export function* range(
  start: number,
  end: number,
  step = 1,
): Generator<number> {
  if (step === 0) {
    throw new Error("Step cannot be zero");
  }

  if (step > 0) {
    for (let i = start; i < end; i += step) {
      yield i;
    }
  } else {
    for (let i = start; i > end; i += step) {
      yield i;
    }
  }
}

export interface Observer<T> {
  update(state: T): void;
}

export class Subject<T> {
  private observers: Observer<T>[] = [];
  private state: T;

  constructor(initialState: T) {
    this.state = initialState;
  }

  getState(): T {
    return this.state;
  }

  subscribe(observer: Observer<T>): void {
    if (!this.observers.includes(observer)) {
      this.observers.push(observer);
    }
  }

  unsubscribe(observer: Observer<T>): void {
    this.observers = this.observers.filter((obs) => obs !== observer);
  }

  setState(newState: T): void {
    this.state = newState;
    this.notify();
  }

  private notify(): void {
    this.observers.forEach((observer) => observer.update(this.state));
  }
}
