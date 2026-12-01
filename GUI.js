import EstadoCelula from './statusCelula.js';
import Joust from './joust.js';
import Celula from './celula.js';

class InterfaceJogo {
  constructor() {
    this.jogo = null;

    this.icones = {
      PLAYER1: "cavalo_branco1.png",
      PLAYER2: "cavalo_preto2.png"
    };
  }

  init() {
    // Mantém o formulário, mas força 8x8 para aderir estritamente ao enunciado.
    const form = document.forms[0];
    form.rows.value = 8;
    form.cols.value = 8;

    const colunas = 8;
    const linhas = 8;

    this.jogo = new Joust(linhas, colunas);
    const matriz = this.jogo.getBoard();

    const tbody = document.querySelector("tbody");
    tbody.innerHTML = "";

    for (let i = 0; i < matriz.length; i++) {
      const tr = document.createElement("tr");
      for (let j = 0; j < matriz[i].length; j++) {
        const td = document.createElement("td");

        if (matriz[i][j] !== EstadoCelula.VAZIA) {
          const img = document.createElement("img");
          img.alt = "Cavalo";
          img.src = `images/${this.icones[matriz[i][j]]}`;
          td.appendChild(img);
        }

        td.onclick = this.jogar.bind(this);
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }

    this._atualizarMensagem();
  }

  _removerEventos() {
    document.querySelectorAll("td").forEach(c => c.onclick = undefined);
  }

  jogar(evt) {
    const imgDaVez = document.querySelector(`img[src*="${this.icones[this.jogo.getTurn()]}"]`);
    const origem = imgDaVez.parentNode;

    try {
      const destino = evt.target;
      const celOrigem = this._coordenadas(origem);
      const celDestino = this._coordenadas(destino);

      this.jogo.move(celOrigem, celDestino);

      const { linha: lo, coluna: co } = celOrigem;
      const { linha: ld, coluna: cd } = celDestino;

      const duracao = 800;
      const umaCelula = document.querySelector("td");
      const tamanho = umaCelula.offsetWidth;

      const animacao = imgDaVez.animate(
        [{ top: 0, left: 0 }, { top: `${(ld - lo) * tamanho}px`, left: `${(cd - co) * tamanho}px` }],
        duracao
      );

      animacao.onfinish = () => {
        origem.textContent = "X";
        origem.className = "queimada";
        destino.innerHTML = "";
        destino.appendChild(imgDaVez);
        this._atualizarMensagem(this.jogo.getWinner());
      };
    } catch (e) {
      this._mensagem(e.message);
    }
  }

  _coordenadas(td) {
    // td pode ser o próprio <td> ou um <img>. Garante pegar o <td> correto:
    const celula = td.tagName === "TD" ? td : td.closest("td");
    return new Celula(celula.parentNode.rowIndex, celula.cellIndex);
  }

  _mensagem(txt) {
    const p = document.getElementById("message");
    p.innerHTML = txt;
  }

  _atualizarMensagem(resultado) {
    this._limparSugeridas();

    const rotulosFinal = {
      DRAW: "Empate!",
      PLAYER2: "Vitória das Pretas!",
      PLAYER1: "Vitória das Brancas!"
    };

    if (rotulosFinal[resultado]) {
      this._mensagem(`Fim de jogo! ${rotulosFinal[resultado]}`);
      this._removerEventos();
    } else {
      const vezTxt = {
        PLAYER1: "Vez das Brancas.",
        PLAYER2: "Vez das Pretas."
      };
      this._mensagem(vezTxt[this.jogo.getTurn()]);
      this._destacarSugeridas();
    }
  }

  _destacarSugeridas() {
    const imgDaVez = document.querySelector(`img[src*="${this.icones[this.jogo.getTurn()]}"]`);
    const origem = imgDaVez.parentNode;
    const movimentos = this.jogo.possibleMoves(this._coordenadas(origem));

    for (const { linha, coluna } of movimentos) {
      const alvo = document.querySelector(`tr:nth-child(${linha + 1}) td:nth-child(${coluna + 1})`);
      alvo.classList.add('sugerida');
    }
  }

  _limparSugeridas() {
    document.querySelectorAll("td").forEach(c => {
      if (!c.classList.contains('queimada')) c.className = '';
    });
  }

  _registrarEventos() {
    const form = document.forms[0];
    form.rows.onchange = this.init.bind(this);
    form.cols.onchange = this.init.bind(this);
    form.start.onclick = this.init.bind(this);
    this.init();
  }
}

const iu = new InterfaceJogo();
iu._registrarEventos();
