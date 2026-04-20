function filtrar() {
    const tipo = document.getElementById("tipo").value;
    const cards = document.querySelectorAll(".card");

    cards.forEach(card => {
        const cTipo = card.dataset.tipo;

        if (!tipo || tipo === cTipo) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

function enviar(e) {
    e.preventDefault();
    alert("Mensagem enviada com sucesso!");
}