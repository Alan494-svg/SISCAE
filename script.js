// O "dicionário" de alunos
let alunos = {};

// Função para cadastrar aluno
function cadastrarAluno() {
    const nome = document.getElementById('nomeAluno').value.trim();

    if (nome === "") {
        alert("Digite um nome válido!");
        return;
    }

    if (alunos[nome]) {
        alert("Aluno já cadastrado!");
        return;
    }

    // Estrutura idêntica ao Python
    alunos[nome] = {
        notas: [],
        frequencia: 0
    };

    atualizarInterface();
    document.getElementById('nomeAluno').value = "";
    alert(`Aluno ${nome} cadastrado com sucesso!`);
}

// Função para registrar nota
function registrarNota() {
    const nome = document.getElementById('selectAlunos').value;
    const nota = parseFloat(document.getElementById('valorEntrada').value);

    if (!nome || isNaN(nota)) {
        alert("Selecione um aluno e insira uma nota válida!");
        return;
    }

    if (alunos[nome].notas.length < 4) {
        alunos[nome].notas.push(nota);
        atualizarInterface();
    } else {
        alert("Este aluno já possui 4 notas registradas.");
    }
}

// Função para registrar frequência
function registrarFrequencia() {
    const nome = document.getElementById('selectAlunos').value;
    const freq = parseInt(document.getElementById('valorEntrada').value);

    if (!nome || isNaN(freq)) {
        alert("Selecione um aluno e insira a frequência!");
        return;
    }

    alunos[nome].frequencia += freq;
    atualizarInterface();
}

// Função para atualizar a tabela e o seletor na tela
function atualizarInterface() {
    const select = document.getElementById('selectAlunos');
    const tabela = document.getElementById('tabelaBoletim');

    // Limpar campos
    select.innerHTML = '<option value="">Selecione um aluno</option>';
    tabela.innerHTML = '';

    for (let nome in alunos) {
        // Atualiza o Select
        let option = document.createElement('option');
        option.value = nome;
        option.textContent = nome;
        select.appendChild(option);

        // Calcula a média (dividindo por 4 conforme seu código original)
        const soma = alunos[nome].notas.reduce((a, b) => a + b, 0);
        const media = alunos[nome].notas.length > 0 ? (soma / 4).toFixed(2) : "0.00";

        // Cria a linha da tabela
        let row = `<tr>
            <td>${nome}</td>
            <td>${alunos[nome].notas.join(' | ')}</td>
            <td>${media}</td>
            <td>${alunos[nome].frequencia}</td>
        </tr>`;
        tabela.innerHTML += row;
    }
}