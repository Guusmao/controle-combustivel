/* =================================
   CALCULAR AO PRESSIONAR ENTER
================================= */

document.addEventListener("keydown", function(event){

    if(event.key === "Enter"){
        calcularGasto();
    }

});

/* =================================
   FUNÇÃO PRINCIPAL
================================= */

function calcularGasto(){

    const quilometragem =
        parseFloat(document.getElementById("quilometragem").value);

    const gasolina =
        parseFloat(document.getElementById("gasolina").value);

    const consumo =
        parseFloat(document.getElementById("consumo").value);

    const faturamento =
        parseFloat(document.getElementById("faturamento").value);

    const resultado =
        document.getElementById("resultado");

    if(
        isNaN(quilometragem) ||
        isNaN(gasolina) ||
        isNaN(consumo) ||
        isNaN(faturamento) ||
        consumo <= 0
    ){
        resultado.style.display = "block";

        resultado.innerHTML =
            "<p>⚠️ Preencha todos os campos corretamente.</p>";

        return;
    }

    // Litros consumidos
    const litrosConsumidos =
        quilometragem / consumo;

    // Gasto com combustível
    const gasto =
        litrosConsumidos * gasolina;

    // Lucro estimado
    const lucro =
        faturamento - gasto;

    // Custo por quilômetro
    const custoKm =
        gasto / quilometragem;

    // Valor faturado por quilômetro
    const valorKm =
        faturamento / quilometragem;

    // Formatação monetária
    const moeda = valor =>
        valor.toLocaleString("pt-BR",{
            style:"currency",
            currency:"BRL"
        });

    resultado.style.display = "block";

    resultado.innerHTML = `
        <p>⛽ Litros consumidos:
        <strong>${litrosConsumidos.toFixed(2)} L</strong></p>

        <p>💸 Gasto com combustível:
        <strong>${moeda(gasto)}</strong></p>

        <p>🚗 Custo por km:
        <strong>${moeda(custoKm)}</strong></p>

        <p>💰 Faturamento:
        <strong>${moeda(faturamento)}</strong></p>

        <p>📊 Valor por km:
        <strong>${moeda(valorKm)}</strong></p>

        <p class="${lucro >= 0 ? 'positivo' : 'negativo'}">
            📈 Lucro estimado:
            ${moeda(lucro)}
        </p>
    `;
}