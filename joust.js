import EstadoCelula from './statusCelula.js';
import Jogador from './jogadores.js';
import Celula from './celula.js';
import Resultado from './vencedor.js';

export default class Joust {
  constructor(qtdLinhas, qtdColunas) {
    this.linhas = qtdLinhas;
    this.colunas = qtdColunas;
    this.vez = Jogador.JOGADOR1;
    this.tabuleiro = this._iniciarTabuleiro();
    this.resultado = Resultado.NENHUM;
  }

  getWinner() {
    return this.resultado;
  }

  getBoard() {
    return this.tabuleiro;
  }

  _iniciarTabuleiro() {
    const m = Array(this.linhas).fill().map(() => Array(this.colunas).fill(EstadoCelula.VAZIA));
    const pecas = [EstadoCelula.JOGADOR1, EstadoCelula.JOGADOR2];

    for (let i = 0; i < pecas.length;) {
      const l = Math.floor(Math.random() * this.linhas);
      const c = Math.floor(Math.random() * this.colunas);
      if (m[l][c] === EstadoCelula.VAZIA) {
        m[l][c] = pecas[i++];
      }
    }
    return m;
  }

  getTurn() {
    return this.vez;
  }

  move(origem, destino) {
    if (this.resultado !== Resultado.NENHUM) {
      throw new Error("Esta partida já foi finalizada.");
    }
    if (!origem || !destino) {
      throw new Error("Célula de origem ou destino inexistente.");
    }

    const { linha: lo, coluna: co } = origem;
    const { linha: ld, coluna: cd } = destino;

    if (origem.equals(destino)) {
      throw new Error("Origem e destino devem ser diferentes.");
    }
    if (!this._noTabuleiro(origem) || !this._noTabuleiro(destino)) {
      throw new Error("Origem ou destino estão fora do tabuleiro.");
    }

    const pecaAtual = this._obterPeca(origem);

    if (pecaAtual === EstadoCelula.VAZIA) {
      throw new Error("A origem não contém um cavalo.");
    }

    if ((pecaAtual === EstadoCelula.JOGADOR1 && this.vez === Jogador.JOGADOR2) ||
      (pecaAtual === EstadoCelula.JOGADOR2 && this.vez === Jogador.JOGADOR1)) {
      throw new Error("Não é a sua vez.");
    }

    if (this._obterPeca(destino) !== EstadoCelula.VAZIA) {
      throw new Error("O destino deve estar vazio.");
    }

    const movimentos = this.possibleMoves(origem);
    const ehValido = movimentos.some(c => c.equals(destino));
    if (!ehValido) {
      throw new Error("Movimento inválido para o cavalo.");
    }

    // Executa o movimento e queima a origem
    this.tabuleiro[ld][cd] = this.tabuleiro[lo][co];
    this.tabuleiro[lo][co] = EstadoCelula.QUEIMADA;

    // Alterna a vez
    this.vez = (this.vez === Jogador.JOGADOR1) ? Jogador.JOGADOR2 : Jogador.JOGADOR1;

    // Verifica término de jogo
    this.resultado = this._fimDeJogo();
  }

  _obterPeca({ linha, coluna }) {
    return this.tabuleiro[linha][coluna];
  }

  _noTabuleiro({ linha, coluna }) {
    const dentro = (v, lim) => v >= 0 && v < lim;
    return dentro(linha, this.linhas) && dentro(coluna, this.colunas);
  }

  possibleMoves({ linha, coluna }, matriz = this.tabuleiro) {
    const candidatos = [
      new Celula(linha - 2, coluna - 1), new Celula(linha - 2, coluna + 1),
      new Celula(linha + 2, coluna - 1), new Celula(linha + 2, coluna + 1),
      new Celula(linha - 1, coluna - 2), new Celula(linha - 1, coluna + 2),
      new Celula(linha + 1, coluna - 2), new Celula(linha + 1, coluna + 2),
    ];
    return candidatos.filter(c =>
      this._noTabuleiro(c) && matriz[c.linha][c.coluna] === EstadoCelula.VAZIA
    );
  }

  _fimDeJogo() {
    const p1Pode = this._podeMover(Jogador.JOGADOR1);
    const p2Pode = this._podeMover(Jogador.JOGADOR2);

    if (!p1Pode && !p2Pode) return Resultado.EMPATE;
    if (!p1Pode) return Resultado.JOGADOR2;
    if (!p2Pode) return Resultado.JOGADOR1;
    return Resultado.NENHUM;
  }

  _podeMover(jogador) {
    const flat = this.tabuleiro.flat();
    const alvo = (jogador === Jogador.JOGADOR1) ? EstadoCelula.JOGADOR1 : EstadoCelula.JOGADOR2;
    const idx = flat.indexOf(alvo);
    if (idx < 0) return false;

    const cel = new Celula(Math.floor(idx / this.colunas), idx % this.colunas);
    return flat.some((_, i) => {
      const destino = new Celula(Math.floor(i / this.colunas), i % this.colunas);
      return this._movimentoValido(cel, destino);
    });
  }

  _movimentoValido(origem, destino) {
    return this.possibleMoves(origem).some(c => c.equals(destino));
  }
}
