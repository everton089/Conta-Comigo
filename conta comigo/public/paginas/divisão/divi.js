const visualizar = (questao) => {
  const quiz = document.getElementById('quiz');

 quiz.innerHTML += `
  <div id="question${questao.id}" class="off">
    <h3>${questao.id}) ${questao.pergunta}</h3>
    <ul class="options">
      ${questao.opcoes
        .map(
          (opcao) =>
            `<li><label><input type="radio" name="questao${questao.id}" value="${opcao}"> ${opcao}</label></li>`
        )
        .join("")}
    </ul>
    <div class="resultado" id="resultado${questao.id}"></div>
  </div>
`;

};

const verificarResposta = (questaoAtual, proxQuestao) => {

  const resposta = document.querySelector(`input[name="questao${questaoAtual.id}"]:checked`);
  
  if (!resposta) return; 

  const display = document.getElementById(`resultado${questaoAtual.id}`);

  if (parseInt(resposta.value) === questaoAtual.respostaCorreta) {
    display.classList.add("ativo");
    display.textContent = "✅ Certo!";

    if(proxQuestao !== undefined){ 
      prox(questaoAtual,proxQuestao)
    }
  } 
  else {
    display.classList.add("ativo");
    display.innerHTML = `❌ Errado! A resposta correta é ${questaoAtual.respostaCorreta}`;
  }
};

const prox = (questaoAtual,proxQuestao) =>{
  setTimeout(() => {
    const elemAtual = document.getElementById(`question${questaoAtual.id}`);
    elemAtual.classList.add("off");
  
    if (proxQuestao) {
      const elemProx = document.getElementById(`question${proxQuestao.id}`);
      elemProx.classList.remove("off");
    }
  }, 3000);

}

document.addEventListener("DOMContentLoaded", () => {
  const quiz = document.getElementById("quiz");

  quiz.innerHTML = `
    <h2>Quiz de Adição</h2>
    <p>Teste seus conhecimentos! Clique na alternativa correta.</p>
  `;

  window.perguntas.forEach((q) => visualizar(q));

  document.getElementById("question1").classList.remove("off");
  document.getElementById("quiz").classList.remove("off");

  window.perguntas.forEach((questao, i) => {
    const proxQuestao = window.perguntas[i + 1];

    const inputs = document.querySelectorAll(`input[name="questao${questao.id}"]`);
    inputs.forEach((input) => {
      input.addEventListener("click", () => verificarResposta(questao, proxQuestao));
    });
  });
});
