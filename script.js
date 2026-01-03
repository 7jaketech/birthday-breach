const PASSWORD = "redteam"; // MUDA SE QUISER
const letterText = `
OPERATION: BIRTHDAY BREACH
STATUS: SUCCESSFUL

Oii, meu amor, como você está? 👾
(Serei bem fofa aqui, eu sei que criei um front bem dark pra combinar com a estética cyber, hahaha, mas você vai gostar, tenho certeza.)

Espero que você tenha aproveitado bem o seu dia, em família. Quero que você saiba o quanto eu me importo com você. Você é sempre muito carinhoso comigo, e eu sei que você se preocupa de verdade, isso é algo que eu admiro muito em você. E não, não é “porque você é homem”. Eu sei que alguns homens tendem a se importar quando têm alguém ali disponível, mas eu sei que, no seu caso, isso vem de você mesmo, da sua essência.

Continue sendo assim comigo, porque eu amo esse seu lado (hehehehe).

EU TE AMO, VOZ DE TROVÃO.
Confie sempre em mim, assim como eu confio em você de olhos fechados. Feliz vida e feliz Ano Novo! Que venham muitos e muitos anos novos, e muita idade nova também hahahaha.

Um beijão da hacker do inferninho,
seu vizinho do Nine Fingers. 🖤💻🔥

Parabéns por mais um ciclo.

Nem todo acesso é concedido.
Alguns são conquistados.

Continue explorando,
quebrando sistemas
e dominando o invisível. 
Eu te amo, meu hacker favorito.

Ass: sua parceira de crimes cibernéticos. (assim eu espero, hahaha) 👾❌

— End of transmission
`;

function unlock() {
  const input = document.getElementById("password").value;
  const error = document.getElementById("error");

  if (input !== PASSWORD) {
    error.textContent = "ACCESS DENIED";
    return;
  }

  document.getElementById("login").remove();
  document.getElementById("letter").classList.remove("hidden");

  // SOM (browser exige ação do usuário — o botão já resolve isso)
  const music = document.getElementById("bgm");
  music.volume = 0.4;
  music.play();

  decryptText(letterText);
}

function decryptText(text) {
  const output = document.getElementById("text");
  let i = 0;

  const interval = setInterval(() => {
    output.textContent += text[i];
    i++;
    if (i >= text.length) clearInterval(interval);
  }, 40);
}
