let alunos = JSON.parse(localStorage.getItem("alunos")) || [];
let grafico;


// CARREGAR DADOS
window.onload = function () {
    const dadosSalvos = localStorage.getItem("alunos");

    if (dadosSalvos) {
        alunos = JSON.parse(dadosSalvos);
        mostrarAlunos();
    }
};

//SALVAR DADOS
function salvarDados() {
    localStorage.setItem("alunos", JSON.stringify(alunos));
}

//Adicionar Aluno
function adicionarAluno() {
    const input = document.getElementById("nomeAluno");
    const nome = input.value;

    if (nome === "") {
        alert("digite um nome!");
        return;
    }

    const aluno = {
        nome: nome,
        presencas: 0,
        faltas: 0
    };

    alunos.push(aluno);
    input.value = "";

    salvarDados();
    mostrarAlunos();
}


// Mostrar Alunos na tela
function mostrarAlunos() {
    const lista = document.getElementById("listaAlunos");
    lista.innerHTML = "";

    alunos.forEach((aluno, index) => {
        const li = document.createElement("li");

        const totalAulas = aluno.presencas + aluno.faltas;
        const frequencia = totalAulas > 0
            ?((aluno.presencas / totalAulas) * 100).toFixed(1)
            : 0;

        li.innerHTML = `
            <strong>${aluno.nome}</strong><br>
            Presenças: ${aluno.presencas} | Faltas: ${aluno.faltas}<br>
            Frequência: ${frequencia}%<br>

            <div class="botoes">
                <button onclick="marcarPresenca(${index})">
                    <i class="fa-solid fa-check"></i>
                </button>

                <button onclick="marcarFalta(${index})">
                    <i class="fa-solid fa-xmark"></i>
                </button>

                <button onclick="excluirAluno(${index})">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </div>
            </div>
        `;

        lista.appendChild(li);

    });
}



// Marcar Presença
function marcarPresenca(index) {
    alunos[index].presencas++;
    salvarDados();
    mostrarAlunos();
}

// Marcar Falta
function marcarFalta(index) {
    alunos[index].faltas++;
    salvarDados();
    mostrarAlunos();
}

// Exluir Aluno
function excluirAluno(index) {
    const confirmar = confirm("Tem certeza que deseja excluir este aluno?");

    if(confirmar) {
        alunos.splice(index, 1);
        salvarDados();
        mostrarAlunos();
    }
}