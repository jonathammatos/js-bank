import dayjs from "dayjs";

export default class Deposit {
  #value;
  #createAt;

  constructor(value) {
    if (typeof value !== "number" || Number.isNaN(value) || value <= 0)
      throw new Error("Valor de Deposito Inválido!");

    this.#value = value;
    this.#createAt = dayjs().format("DD/MM/YYYY hh:mm:ss");
  }

  get amountToDeosit() {
    return this.#value;
  }

  get depositDate() {
    return this.#createAt;
  }
}
