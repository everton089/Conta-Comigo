class Pergunta {
    constructor(pergunta, id, respostaCorreta,opcoes = []) {
        this.pergunta = pergunta;
        this.id = id;
        this.respostaCorreta = respostaCorreta;
        this.opcoes = [opcoes[0],opcoes[1],opcoes[2],opcoes[3],opcoes[4]]
    }
}

window.perguntas = [
    new Pergunta("Quanto é 2 + 3?", 1, 5,[3,5,4,6,7]),
    new Pergunta("Quanto é 40 + 10?", 2, 50,[10,50,20,30,80]),
    new Pergunta("Quanto é 50 + 10?", 3, 60,[10,60,20,30,80]),
    new Pergunta("Quanto é 7 + 8?", 4, 15,[14,16,15,13,12]),
    new Pergunta("Quanto é 12 + 5?", 5, 17,[15,17,16,18,19]),
    new Pergunta("Quanto é 9 + 6?", 6, 15,[13,15,14,16,17]),
    new Pergunta("Quanto é 20 + 15?", 7, 35,[30,35,40,25,20]),
    new Pergunta("Quanto é 30 + 25?", 8, 55,[50,55,60,45,65]),
    new Pergunta("Quanto é 18 + 7?", 9, 25,[23,24,25,26,27]),
    new Pergunta("Quanto é 14 + 11?", 10, 25,[24,25,26,23,22]),
    new Pergunta("Quanto é 8 + 9?", 11, 17,[16,17,18,15,19]),
    new Pergunta("Quanto é 35 + 10?", 12, 45,[40,45,50,35,55]),
    new Pergunta("Quanto é 22 + 13?", 13, 35,[33,35,36,32,34]),
    new Pergunta("Quanto é 17 + 8?", 14, 25,[24,25,26,23,27]),
    new Pergunta("Quanto é 6 + 15?", 15, 21,[20,21,22,19,23]),
    new Pergunta("Quanto é 9 + 18?", 16, 27,[26,27,28,25,29]),
    new Pergunta("Quanto é 40 + 20?", 17, 60,[55,60,65,50,70]),
    new Pergunta("Quanto é 13 + 12?", 18, 25,[24,25,26,23,27]),
    new Pergunta("Quanto é 7 + 19?", 19, 26,[25,26,27,24,28]),
    new Pergunta("Quanto é 21 + 15?", 20, 36,[35,36,37,34,38]),
];


