function convertertemp() {
    let celsius = Number(window.prompt("Digite uma temperatura em Celsius:"))

    //Conversao
    let kelvin = celsius + 273.15;
    let f = (celsius * 1.8) + 32

    document.getElementById ("result-temp").innerHTML =
        "A temperatura de " + celsius + "°C, corresponde a:" +
        kelvin + " °K (Kelvin)" +
        f + " °F (Fahrenheit)"
}