let cotacao = Number(window.prompt("Antes de mais nada. Quanto está a cotação do dólar hoje?"))

function convertermoney() {
    let reais = Number(window.prompt("Quanto R$ você tem na carteira?"))

    //Conversao
    let dolares = reais / cotacao;

    document.getElementById ("result-money").innerHTML =
        "Com R$" + reais + " você pode comprar: " +
        "U$" + dolares
}