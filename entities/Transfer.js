import dayjs from "dayjs";
import User from "./User.js";
export default class Transfer {
  #fromUser;
  #toUser;
  #value;
  #createAt;

  constructor(fromUser, toUser, value) {
    if (!(fromUser instanceof User))
      throw new Error("Usuário de origem inválido");

    if (!(toUser instanceof User))
      throw new Error("Usuário de destino inválido");

    if (value <= 0) throw new Error("Valor inválido");

    this.#fromUser = fromUser;
    this.#toUser = toUser;
    this.#value = value;
    this.#createAt = dayjs().format("DD/MM/YYYY hh:mm:ss");
  }

  get amountToTransfer() {
    return this.#value;
  }

  get transferDate() {
    return this.#createAt;
  }

  get fromUser() {
    return this.#fromUser;
  }

  get toUser() {
    return this.#toUser;
  }
}
