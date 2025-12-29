import Transfer from "./Transfer.js";

export default class Account {
  #balance;
  #deposit;
  #loans;
  #transfer;
  #user;

  constructor(user) {
    this.#user = user;
    this.#balance = 0;
    this.#deposit = [];
    this.#loans = [];
    this.#transfer = [];
  }

  get balance() {
    return this.#balance;
  }

  get deposit() {
    return this.#deposit;
  }

  get loans() {
    return this.#loans;
  }

  get transfer() {
    return this.#transfer;
  }

  get user() {
    return this.#user;
  }

  addDeposit(deposit) {
    this.#balance += deposit.value;
    this.#deposit.push(deposit);
  }

  addLoan(loan) {
    this.#balance += loan.value;
    this.#loans.push(loan);
  }

  addTransfer(transfer) {
    if (!(transfer instanceof Transfer)) {
      throw new Error("Transferência inválida!");
    }

    if (transfer.toUser.email === this.#user.email) {
      this.#balance += transfer.value;
      this.#transfer.push(transfer);
    } else if (transfer.fromUser.email === this.#user.email) {
      this.#balance -= transfer.value;
      this.#transfer.push(transfer);
    }
  }
}
