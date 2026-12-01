export default class Cell {
  constructor(linha, coluna) {
    this.linha = linha;
    this.coluna = coluna;
  }
  equals(outra) {
    return (outra.linha === this.linha && outra.coluna === this.coluna);
  }
}