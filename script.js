function sortearTimes() {
    const texto = document.getElementById("lista").value;

    if (texto.trim() === "") {
        alert("Digite pelo menos um nome!");
        return;
    }

    let nomes = texto.split("\n").filter(nome => nome.trim() !== "");

    if (nomes.length < 3) {
        alert("Digite pelo menos 3 nomes!");
        return;
    }

    // Limpar listas
    document.getElementById("time1").innerHTML = "";
    document.getElementById("time2").innerHTML = "";
    document.getElementById("time3").innerHTML = "";

    let times = [[], [], []];

    // 🔥 1️⃣ Garantir que os 3 primeiros fiquem separados
    times[0].push(nomes[0]);
    times[1].push(nomes[1]);
    times[2].push(nomes[2]);

    // Remover os 3 primeiros da lista
    nomes = nomes.slice(3);

    // 🔄 Embaralhar o restante
    for (let i = nomes.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [nomes[i], nomes[j]] = [nomes[j], nomes[i]];
    }

    // 🔁 Distribuir o restante normalmente
    nomes.forEach((nome, index) => {
        const numeroTime = index % 3;
        times[numeroTime].push(nome);
    });

    // 🖥 Mostrar na tela
    times.forEach((time, index) => {
        const ul = document.getElementById("time" + (index + 1));

        time.forEach(jogador => {
            const li = document.createElement("li");
            li.textContent = jogador;
            ul.appendChild(li);
        });
    });
}