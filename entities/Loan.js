import dayjs from "dayjs";
import Installment from "./Instanllment.js";
export default class Loan {
  //taxa de juros
  static #fee = 1.05;
  #value;
  #loanDate;
  #loanInstallments;

  constructor(value, numberOfInstallments) {
    if (value <= 0 || numberOfInstallments <= 0)
      throw new Error("Valores Inválidos!");

    this.#value = value;
    this.#loanInstallments = [];
    this.#payInInstallments(value, numberOfInstallments);
    this.#loanDate = dayjs().format("DD/MM/YYYY hh:mm:ss");
  }

  #payInInstallments(value, numberOfInstallments) {
    for (let i = 1; i <= numberOfInstallments; i++) {
      this.#loanInstallments.push(
        new Installment((value * Loan.#fee) / numberOfInstallments, i)
      );
    }
  }

  get loanDate() {
    return this.#loanDate;
  }

  get loanAmount() {
    return this.#value;
  }

  get installments() {
    return this.#loanInstallments;
  }

  static set fee(newFeePercentage) {
    if (newFeePercentage <= 0) throw new Error("Taxa inválida");
    Loan.#fee = 1 + newFeePercentage / 100;
  }

  static get fee() {
    return this.#fee;
  }
}
