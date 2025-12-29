export default class Installment {
  #value;
  #number;
  #status;

  constructor(value, number) {
    this.#value = value;
    this.#number = number;
    this.#status = 0;
  }
}
