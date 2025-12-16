class ContaBancaria {
  // Campos privados
  #saldo;
  #senha;

  constructor(titular, senhaInicial) {
    this.titular = titular;  // público
    this.#saldo = 0;         // privado
    this.#senha = senhaInicial; // privado
  }

  // Método privado para validar a senha
  #validarSenha(senha) {
    return senha === this.#senha;
  }

  // Método público para ver o saldo (com proteção)
  verSaldo(senha) {
    if (!this.#validarSenha(senha)) {
      throw new Error('Senha incorreta. Acesso negado ao saldo.');
    }
    return this.#saldo;
  }

  // Método público para depositar
  depositar(valor) {
    if (valor <= 0) {
      throw new Error('Valor de depósito deve ser positivo.');
    }
    this.#saldo += valor;
  }

  // Método público para sacar
  sacar(valor, senha) {
    if (!this.#validarSenha(senha)) {
      throw new Error('Senha incorreta. Saque não autorizado.');
    }

    if (valor <= 0) {
      throw new Error('Valor de saque deve ser positivo.');
    }

    if (valor > this.#saldo) {
      throw new Error('Saldo insuficiente.');
    }

    this.#saldo -= valor;
  }

  // Método público para alterar senha (encapsulado)
  alterarSenha(senhaAntiga, senhaNova) {
    if (!this.#validarSenha(senhaAntiga)) {
      throw new Error('Senha antiga incorreta. Não foi possível alterar a senha.');
    }

    if (!senhaNova || senhaNova.length < 4) {
      throw new Error('Nova senha deve ter pelo menos 4 caracteres.');
    }

    this.#senha = senhaNova;
  }
}

// Exemplo de uso
const conta = new ContaBancaria('João', '1234');

// Depósito
conta.depositar(500);

// Ver saldo com senha correta
console.log('Saldo:', conta.verSaldo('1234')); // Saldo: 500

// Tentar acessar diretamente (vai falhar)
console.log(conta.saldo);   // undefined
// console.log(conta.#saldo); // Erro de sintaxe: Private field '#saldo' must be declared in an enclosing class

// Saque
conta.sacar(100, '1234');
console.log('Saldo após saque:', conta.verSaldo('1234')); // Saldo após saque: 400
