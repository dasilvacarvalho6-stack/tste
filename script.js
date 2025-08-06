let jogos = [];
let selecoes = [];

window.onload = async () => {
  const res = await fetch('data/jogos.json');
  jogos = await res.json();
  carregarDias();
  carregarLigas();
  exibirJogos('Hoje');
};

function carregarDias() {
  const dias = ['Hoje', 'Amanhã', 'Sábado', 'Domingo'];
  const ul = document.getElementById('dias-semana');
  dias.forEach(dia => {
    const li = document.createElement('li');
    li.textContent = dia;
    li.onclick = () => exibirJogos(dia);
    ul.appendChild(li);
  });
}

function carregarLigas() {
  const container = document.getElementById('ligas-container');
  const ligas = [...new Set(jogos.map(j => j.liga))];
  ligas.forEach(liga => {
    const div = document.createElement('div');
    div.textContent = liga;
    container.appendChild(div);
  });
}

function exibirJogos(dia) {
  const container = document.getElementById('jogos-container');
  container.innerHTML = '';
  const filtrados = jogos.filter(j => j.dia === dia);
  filtrados.forEach(jogo => {
    const div = document.createElement('div');
    div.innerHTML = `
      <h3>${jogo.timeA} x ${jogo.timeB}</h3>
      <div>
        ${jogo.odds.map((odd, idx) => `<button onclick="selecionarOdd('${jogo.timeA} x ${jogo.timeB}', '${odd.mercado}', ${odd.valor})">${odd.mercado}: ${odd.valor}</button>`).join('')}
      </div>
      <hr/>
    `;
    container.appendChild(div);
  });
}

function selecionarOdd(jogo, mercado, valor) {
  selecoes.push({ jogo, mercado, valor });
  atualizarBoletim();
}

function atualizarBoletim() {
  const ul = document.getElementById('selecoes');
  ul.innerHTML = '';
  selecoes.forEach(sel => {
    const li = document.createElement('li');
    li.textContent = `${sel.jogo} - ${sel.mercado} @ ${sel.valor}`;
    ul.appendChild(li);
  });

  const valorAposta = parseFloat(document.getElementById('valor-aposta').value) || 0;
  const totalOdd = selecoes.reduce((acc, s) => acc * s.valor, 1);
  document.getElementById('total-retorno').textContent = (valorAposta * totalOdd).toFixed(2);
}

function finalizarAposta() {
  alert("Aposta finalizada! Código: APX-" + Math.floor(Math.random() * 999999));
}