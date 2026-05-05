// Mock de saldo inicial
if (!localStorage.getItem("saldo")) {
    localStorage.setItem("saldo", "1000");
}

function getSaldo() {
    return parseFloat(localStorage.getItem("saldo")) || 0;
}

function setSaldo(value) {
    localStorage.setItem("saldo", value.toString());
}

function updateSaldo(value) {
    let saldo = getSaldo();
    saldo += value;
    setSaldo(saldo);
    alert(`Saldo atual: R$${saldo.toFixed(2)}`);
}

function jogarSlot() {
    const aposta = parseFloat(prompt("Digite o valor da aposta: R$"));
    if (Number.isNaN(aposta) || aposta <= 0) {
        alert("Informe um valor de aposta válido.");
        return;
    }

    const saldo = getSaldo();
    if (aposta > saldo) {
        alert("Saldo insuficiente!");
        return;
    }

    updateSaldo(-aposta);

    const ganhou = Math.random() >= 0.5;
    const premio = ganhou ? aposta * 2 : 0;
    const resultado = ganhou ? "GANHOU 2x!" : "PERDEU";

    setTimeout(() => {
        if (ganhou) {
            updateSaldo(premio);
        } else {
            alert(resultado);
        }
    }, 2000);
}
