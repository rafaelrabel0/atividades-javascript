function converter() {
    let metros = window.prompt("Digite uma distância em metros:")

    //Conversao
    let km = metros / 1000;
    let hm = metros / 100;
    let dam = metros / 10;
    let dm = metros / 10;
    let cm = metros / 100;
    let mm = metros / 1000;

    window.alert(
        "A disntância de " + metros + " metros, corresponde a:\n\n" +
        km + " quilômetros (Km)\n" +
        hm + " hectômetros (Hm)\n" +
        dam + " decâmetros (Dam)\n" +
        dm + " decímetros (dm)\n" +
        cm + " centímetros (cm)\n" +
        mm + " milímetros (mm)"
    )
}