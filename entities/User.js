import Account from "./Account.js";

export default class User {
  #fullName;
  #email;
  #account;

  constructor(email, fullName) {
    this.#fullName = fullName;
    this.#email = email;
    this.#account = new Account(this);
  }

  get email() {
    return this.#email;
  }

  get account() {
    return this.#account;
  }

  get fullName() {
    this.#fullName;
  }
}
