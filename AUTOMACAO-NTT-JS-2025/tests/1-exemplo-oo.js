class ContaBancaria {
  // Atributo privado
  #saldo;

  constructor(titular, saldoInicial = 0) {
    this.titular = titular;   // atributo público
    this.#saldo = saldoInicial;
  }

  // Método público
  depositar(valor) {
    if (valor <= 0) {
      console.log("Valor de depósito inválido.");
      return;
    }
    this.#saldo += valor;
    console.log(`Depósito de R$ ${valor} realizado. Saldo atual: R$ ${this.#saldo}.`);
  }

  // Método público
  sacar(valor) {
    if (valor > this.#saldo) {
      console.log("Saldo insuficiente.");
      return;
    }
    this.#saldo -= valor;
    console.log(`Saque de R$ ${valor} realizado. Saldo atual: R$ ${this.#saldo}.`);
  }

  // Método de leitura (getter) do saldo
  getSaldo() {
    return this.#saldo;
  }
}

// Uso
const conta = new ContaBancaria("Maria", 1000);
conta.depositar(500);       // Depósito de R$ 500 realizado. Saldo atual: R$ 1500.
conta.sacar(200);           // Saque de R$ 200 realizado. Saldo atual: R$ 1300.
console.log(conta.getSaldo()); // 1300

// Acesso direto ao campo privado NÃO é permitido:
// console.log(conta.#saldo); // ERRO de sintaxe