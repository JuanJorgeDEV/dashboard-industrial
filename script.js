/*
  DASHBOARD INDUSTRIAL SCADA
  Disciplina: Desenvolvimento Web Front-End
  SENAI Ribeirão Preto — 1º Semestre
  Aula 15: If/Else, Switch, For
*/

// Controla se a emergência está ativa
let emergenciaAtiva = false;

// Conta quantos segundos o sensor ficou acima de 95°C
let segundosCriticos = 0;


/* =======================================
   FUNÇÃO 1: validarAcesso(nome)
   Valida o campo de nome do operador.
   Se vazio → erro. Se preenchido → abre o painel.
   ======================================= */
function validarAcesso(nome) {
  const mensagemErro = document.getElementById('mensagemErro');

  // Se o nome estiver vazio (if)
  if (nome.trim() === '') {
    mensagemErro.textContent = '⚠️ Por favor, informe o nome do operador.';
    return; // Para aqui, não faz mais nada
  }

  // Se chegou aqui, o nome está preenchido (else implícito)
  mensagemErro.textContent = '';
  document.getElementById('nomeOperador').textContent = nome;
  document.getElementById('painelLogin').classList.add('oculto');
  document.getElementById('painelPrincipal').classList.remove('oculto');

  // Preenche a lista de máquinas assim que o painel abre
  gerarListaMaquinas();

  // Inicia o monitoramento do sensor a cada 2 segundos
  setInterval(monitorarSensor, 2000);
}


/* =======================================
   FUNÇÃO 2: gerarListaMaquinas()
   Usa um laço FOR para criar 5 opções
   de máquinas dentro do <select>.
   ======================================= */
function gerarListaMaquinas() {
  const select = document.getElementById('selectMaquinas');

  // Array com os nomes das máquinas
  const nomeMaquinas = ['Prensa', 'Torno', 'CNC', 'Fresadora', 'Injetora'];

  // Laço FOR: percorre cada máquina e cria uma <option>
  for (let i = 0; i < nomeMaquinas.length; i++) {
    const opcao = document.createElement('option');
    opcao.value = 'maquina' + (i + 1);         // ex: "maquina1"
    opcao.textContent = nomeMaquinas[i] + ' ' + (i + 1); // ex: "Prensa 1"
    select.appendChild(opcao);
  }
}


/* =======================================
   FUNÇÃO 3: verificarStatus(maquina)
   Usa SWITCH para retornar uma mensagem
   diferente para cada máquina selecionada.
   ======================================= */
function verificarStatus(maquina) {
  const campoStatus = document.getElementById('statusMaquina');

  let mensagem = '';

  switch (maquina) {
    case 'maquina1':
      mensagem = '✅ Prensa 1 — Em operação normal.';
      break;
    case 'maquina2':
      mensagem = '🔧 Torno 2 — Manutenção necessária.';
      break;
    case 'maquina3':
      mensagem = '✅ CNC 3 — Em operação normal.';
      break;
    case 'maquina4':
      mensagem = '⛔ Fresadora 4 — Desligada.';
      break;
    case 'maquina5':
      mensagem = '🔧 Injetora 5 — Aguardando técnico.';
      break;
    default:
      mensagem = ''; // Nenhuma máquina selecionada
  }

  campoStatus.textContent = mensagem;
}


/* =======================================
   FUNÇÃO 4: monitorarSensor()
   Simula um sensor térmico com valor aleatório.
   Aplica a cascata lógica (if/else if/else)
   para colorir o visor conforme a temperatura.
   ======================================= */
function monitorarSensor() {
  // Se a emergência estiver ativa, não faz nada
  if (emergenciaAtiva) return;

  // Gera uma temperatura aleatória entre 30°C e 100°C
  const temperatura = Math.floor(Math.random() * 71) + 30;

  const visor = document.getElementById('visorTemperatura');
  const label = document.getElementById('labelTemperatura');

  // Atualiza o visor com a temperatura atual
  visor.textContent = temperatura + '°C';

  // Remove todas as classes anteriores de cor
  visor.className = 'visor';
  label.className = 'label-temp';

  // CASCATA LÓGICA (if / else if / else)
  if (temperatura < 50) {
    // Normal
    visor.classList.add('normal');
    label.classList.add('normal');
    label.textContent = 'Normal';
    segundosCriticos = 0; // reseta o contador de emergência

  } else if (temperatura <= 80) {
    // Alerta
    visor.classList.add('alerta');
    label.classList.add('alerta');
    label.textContent = 'Alerta';
    segundosCriticos = 0;

  } else {
    // Perigo
    visor.classList.add('perigo');
    label.classList.add('perigo');
    label.textContent = 'PERIGO — SUPERAQUECIMENTO';

    // DESAFIO EXTRA: verifica emergência acima de 95°C
    if (temperatura > 95) {
      segundosCriticos += 2; // setInterval roda a cada 2 segundos

      if (segundosCriticos >= 5) {
        emergenciaAtiva = true;
        alert('🚨 PARADA DE EMERGÊNCIA ATIVADA! Reinicie a página para continuar.');
      }
    } else {
      segundosCriticos = 0;
    }
  }
}
