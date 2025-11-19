class Pergunta {
    constructor(pergunta, id, respostaCorreta, opcoes = []) {
        this.pergunta = pergunta;
        this.id = id;
        this.respostaCorreta = respostaCorreta;
        this.opcoes = [opcoes[0], opcoes[1], opcoes[2], opcoes[3], opcoes[4]];
    }
}

window.perguntas = [
    new Pergunta("Quanto é 2 × 3?", 1, 6, [5, 6, 7, 4, 8]),
    new Pergunta("Quanto é 4 × 5?", 2, 20, [15, 25, 20, 30, 10]),
    new Pergunta("Quanto é 6 × 3?", 3, 18, [12, 18, 20, 15, 16]),
    new Pergunta("Quanto é 7 × 8?", 4, 56, [54, 48, 56, 64, 58]),
    new Pergunta("Quanto é 9 × 6?", 5, 54, [45, 56, 54, 48, 52]),
    new Pergunta("Quanto é 5 × 5?", 6, 25, [20, 30, 25, 35, 15]),
    new Pergunta("Quanto é 8 × 4?", 7, 32, [28, 30, 32, 36, 40]),
    new Pergunta("Quanto é 10 × 3?", 8, 30, [25, 35, 30, 40, 20]),
    new Pergunta("Quanto é 12 × 2?", 9, 24, [20, 22, 24, 26, 28]),
    new Pergunta("Quanto é 9 × 9?", 10, 81, [72, 90, 81, 85, 79]),
    new Pergunta("Quanto é 11 × 3?", 11, 33, [30, 33, 36, 31, 34]),
    new Pergunta("Quanto é 7 × 5?", 12, 35, [30, 35, 40, 25, 45]),
    new Pergunta("Quanto é 6 × 7?", 13, 42, [40, 42, 48, 36, 44]),
    new Pergunta("Quanto é 3 × 9?", 14, 27, [24, 27, 30, 25, 28]),
    new Pergunta("Quanto é 8 × 6?", 15, 48, [46, 50, 48, 52, 42]),
    new Pergunta("Quanto é 5 × 8?", 16, 40, [35, 45, 40, 30, 50]),
    new Pergunta("Quanto é 9 × 4?", 17, 36, [32, 34, 36, 38, 40]),
    new Pergunta("Quanto é 2 × 9?", 18, 18, [16, 18, 20, 15, 14]),
    new Pergunta("Quanto é 3 × 7?", 19, 21, [18, 20, 21, 24, 25]),
    new Pergunta("Quanto é 12 × 3?", 20, 36, [32, 36, 38, 40, 34]),
];
