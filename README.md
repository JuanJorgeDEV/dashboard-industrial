# Dashboard Industrial SCADA — Indústria 4.0

Projeto prático da disciplina **Desenvolvimento Web Front-End**  
SENAI Ribeirão Preto — 1º Semestre — Prof. Heber Castro

## Como abrir

Basta abrir o arquivo `index.html` no navegador. Nenhuma instalação necessária.

## Arquivos

| Arquivo | Função |
|---|---|
| `index.html` | Estrutura da página (HTML) |
| `style.css` | Visual industrial: cores escuras, fonte monoespaçada |
| `script.js` | Lógica: if/else, switch, for, setInterval |

## Funcionalidades implementadas

- **validarAcesso(nome)** — valida o campo do operador com `if/else`
- **gerarListaMaquinas()** — popula o `<select>` com 5 máquinas usando laço `for`
- **verificarStatus(maquina)** — retorna status diferente por máquina com `switch`
- **monitorarSensor()** — simula temperatura aleatória com cascata `if/else if/else` e cores dinâmicas
- **Desafio Extra** — botão de emergência dispara `alert` se temperatura > 95°C por mais de 5 segundos
