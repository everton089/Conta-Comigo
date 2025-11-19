class Pergunta {
    constructor(pergunta, id, respostaCorreta, opcoes = []) {
        this.pergunta = pergunta;
        this.id = id;
        this.respostaCorreta = respostaCorreta;
        this.opcoes = [opcoes[0], opcoes[1], opcoes[2], opcoes[3], opcoes[4]];
    }
}

window.perguntas = [
    new Pergunta("Quanto é 6 ÷ 2?", 1, 3, [2, 3, 4, 5, 6]),
    new Pergunta("Quanto é 12 ÷ 3?", 2, 4, [3, 4, 5, 6, 2]),
    new Pergunta("Quanto é 20 ÷ 5?", 3, 4, [2, 3, 4, 5, 6]),
    new Pergunta("Quanto é 15 ÷ 3?", 4, 5, [3, 4, 5, 6, 7]),
    new Pergunta("Quanto é 18 ÷ 6?", 5, 3, [2, 3, 4, 5, 6]),
    new Pergunta("Quanto é 16 ÷ 4?", 6, 4, [2, 3, 4, 5, 6]),
    new Pergunta("Quanto é 24 ÷ 8?", 7, 3, [2, 3, 4, 5, 6]),
    new Pergunta("Quanto é 36 ÷ 9?", 8, 4, [3, 4, 5, 6, 7]),
    new Pergunta("Quanto é 25 ÷ 5?", 9, 5, [4, 5, 6, 7, 8]),
    new Pergunta("Quanto é 40 ÷ 10?", 10, 4, [3, 4, 5, 6, 7]),
    new Pergunta("Quanto é 28 ÷ 7?", 11, 4, [3, 4, 5, 6, 7]),
    new Pergunta("Quanto é 27 ÷ 3?", 12, 9, [8, 9, 10, 7, 6]),
    new Pergunta("Quanto é 45 ÷ 5?", 13, 9, [8, 9, 10, 7, 6]),
    new Pergunta("Quanto é 63 ÷ 7?", 14, 9, [8, 9, 10, 11, 7]),
    new Pergunta("Quanto é 32 ÷ 8?", 15, 4, [2, 3, 4, 5, 6]),
    new Pergunta("Quanto é 50 ÷ 5?", 16, 10, [8, 9, 10, 11, 12]),
    new Pergunta("Quanto é 72 ÷ 8?", 17, 9, [8, 9, 10, 7, 6]),
    new Pergunta("Quanto é 54 ÷ 9?", 18, 6, [5, 6, 7, 8, 9]),
    new Pergunta("Quanto é 81 ÷ 9?", 19, 9, [7, 8, 9, 10, 11]),
    new Pergunta("Quanto é 42 ÷ 6?", 20, 7, [5, 6, 7, 8, 9]),
];
