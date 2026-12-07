const formAgendamento = document.getElementById("formAgendamento");
const listaAgendamentos = document.getElementById("listaAgendamentos");
const mensagem = document.getElementById("mensagem");

let agendamentos = JSON.parse(localStorage.getItem("agendamentos")) || [];

function salvarAgendamentos() {
    localStorage.setItem("agendamentos", JSON.stringify(agendamentos));
}

function mostrarAgendamentos() {
    listaAgendamentos.innerHTML = "";

    if (agendamentos.length === 0) {
        listaAgendamentos.innerHTML = "<p>Nenhum agendamento cadastrado.</p>";
        return;
    }

    agendamentos.forEach((agendamento, indice) => {
        const card = document.createElement("div");
        card.className = "agendamento-card";

        card.innerHTML = `
            <h3>${agendamento.nome}</h3>
            <p><strong>Telefone:</strong> ${agendamento.telefone}</p>
            <p><strong>Serviço:</strong> ${agendamento.servico}</p>
            <p><strong>Data:</strong> ${agendamento.data.split("-").reverse().join("/")}</p>
            <p><strong>Horário:</strong> ${agendamento.horario}</p>
            <p><strong>Endereço:</strong> ${agendamento.endereco}</p>
            <p><strong>Descrição:</strong> ${agendamento.descricao || "Não informada"}</p>
            <button class="botao-cancelar" onclick="cancelarAgendamento(${indice})">
                Cancelar agendamento
            </button>
        `;

        listaAgendamentos.appendChild(card);
    });
}

formAgendamento.addEventListener("submit", function(event) {
    event.preventDefault();

    const novoAgendamento = {
        nome: document.getElementById("nome").value.trim(),
        telefone: document.getElementById("telefone").value.trim(),
        servico: document.getElementById("servico").value,
        data: document.getElementById("data").value,
        horario: document.getElementById("horario").value,
        endereco: document.getElementById("endereco").value.trim(),
        descricao: document.getElementById("descricao").value.trim()
    };
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const dataSelecionada = new Date(
        novoAgendamento.data + "T00:00:00"
    );

    if (dataSelecionada < hoje) {
        mensagem.textContent = "Não é possível agendar em uma data passada.";
        mensagem.style.color = "red";
        return;
    }
    const horarioOcupado = agendamentos.some(agendamento =>
        agendamento.data === novoAgendamento.data &&
        agendamento.horario === novoAgendamento.horario
    );

    if (horarioOcupado) {
        mensagem.textContent = "Esse horário já está reservado. Escolha outro.";
        mensagem.style.color = "red";
        return;
    }

    agendamentos.push(novoAgendamento);

    salvarAgendamentos();
    mostrarAgendamentos();

    mensagem.textContent = "Agendamento realizado com sucesso!";
    mensagem.style.color = "green";

    formAgendamento.reset();
});

function cancelarAgendamento(indice) {
    const confirmar = confirm(
        "Tem certeza de que deseja cancelar este agendamento?"
    );

    if (!confirmar) {
        return;
    }

    agendamentos.splice(indice, 1);

    salvarAgendamentos();
    mostrarAgendamentos();
}

mostrarAgendamentos();