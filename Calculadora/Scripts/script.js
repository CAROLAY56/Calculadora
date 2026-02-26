let expresion = "";
const botones = document.querySelectorAll("button");
const resultado = document.getElementById("Resultado");

botones.forEach(boton => {
    boton.addEventListener("click", () => {
        const valor = boton.textContent;

        if (valor === "C") {
            expresion = "";           
            resultado.textContent = "0"; 
        
        } else if (valor === "=") {
            try {
                const evalResultado = eval(expresion);
                resultado.textContent = evalResultado;
                expresion = evalResultado.toString();
            } catch (error) {
                resultado.textContent = "Profe ten piedaddddddddd";
                expresion = "";
            }
        
        } else if (valor === "⬅️") {
            expresion=expresion.slice(0,-1);
            resultado.textContent = expresion || "0";
        } else {
           
            expresion += valor;
            resultado.textContent = expresion;
        }
            

    }); 
});