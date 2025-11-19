class Pergunta {
    constructor(pergunta, id, respostaCorreta, opcoes = []) {
        this.pergunta = pergunta;
        this.id = id;
        this.respostaCorreta = respostaCorreta;
        this.opcoes = [opcoes[0], opcoes[1], opcoes[2], opcoes[3], opcoes[4]];
    }
}

window.perguntas = [
    new Pergunta("Quanto é 5 - 2?", 1, 3, [2, 3, 4, 1, 0]),
    new Pergunta("Quanto é 10 - 4?", 2, 6, [5, 6, 7, 4, 8]),
    new Pergunta("Quanto é 20 - 5?", 3, 15, [14, 15, 16, 13, 12]),
    new Pergunta("Quanto é 9 - 3?", 4, 6, [5, 6, 7, 4, 8]),
    new Pergunta("Quanto é 12 - 7?", 5, 5, [4, 5, 6, 3, 2]),
    new Pergunta("Quanto é 15 - 9?", 6, 6, [5, 6, 7, 4, 8]),
    new Pergunta("Quanto é 25 - 10?", 7, 15, [14, 15, 16, 13, 12]),
    new Pergunta("Quanto é 30 - 12?", 8, 18, [17, 18, 19, 16, 20]),
    new Pergunta("Quanto é 40 - 15?", 9, 25, [24, 25, 26, 23, 27]),
    new Pergunta("Quanto é 22 - 9?", 10, 13, [12, 13, 14, 11, 15]),
    new Pergunta("Quanto é 18 - 7?", 11, 11, [10, 11, 12, 9, 13]),
    new Pergunta("Quanto é 50 - 25?", 12, 25, [24, 25, 26, 23, 27]),
    new Pergunta("Quanto é 35 - 20?", 13, 15, [14, 15, 16, 13, 17]),
    new Pergunta("Quanto é 60 - 30?", 14, 30, [29, 30, 31, 28, 32]),
    new Pergunta("Quanto é 17 - 8?", 15, 9, [8, 9, 10, 7, 6]),
    new Pergunta("Quanto é 25 - 9?", 16, 16, [15, 16, 17, 14, 18]),
    new Pergunta("Quanto é 45 - 20?", 17, 25, [24, 25, 26, 23, 22]),
    new Pergunta("Quanto é 33 - 11?", 18, 22, [21, 22, 23, 20, 24]),
    new Pergunta("Quanto é 27 - 19?", 19, 8, [7, 8, 9, 6, 10]),
    new Pergunta("Quanto é 40 - 18?", 20, 22, [21, 22, 23, 20, 24]),
];
