const titulo = document.querySelector('#titulo');
const botao = document.querySelector('#btn-mudar');
const caixa = document.querySelector('#caixa-magica');
const texto = document.querySelector('#texto-caixa');

botao.addEventListener('click', () => {
    titulo.innerText = "DOM manipulado com sucesso!";
    titulo.style.color = "purple";
    document.body.style.backgroundColor = "#f0f0f0";
});

let caixaHeight = 300;
let caixaWidth = 300;

window.addEventListener('keydown', () => {

    texto.innerHTML = event.key

    if (event.key == "r") {
        if (caixa.style.backgroundColor == "red") {
            caixa.style.backgroundColor = "white";
            caixa.style.boxShadow = "none";
        } else {
            caixa.style.backgroundColor = "red";
            caixa.style.boxShadow = "0 0 20px 10px red";
        }
    }

    if (event.key == "g") {
        if (caixa.style.backgroundColor == "green") {
            caixa.style.backgroundColor = "white";
            caixa.style.boxShadow = "none";
        } else {
            caixa.style.backgroundColor = "green";
            caixa.style.boxShadow = "0 0 20px 10px green";
        }
    }

    if (event.key == "b") {
        if (caixa.style.backgroundColor == "blue") {
            caixa.style.backgroundColor = "white";
            caixa.style.boxShadow = "none";
        } else {
            caixa.style.backgroundColor = "blue";
            caixa.style.boxShadow = "0 0 20px 10px blue";
        }
    }

    if (event.key == "Enter") {
        caixaHeight += 50;
        caixaWidth += 50;
        caixa.style.height = caixaHeight + "px";
        caixa.style.width = caixaWidth + "px";
    }

    if (event.key == "Shift") {
        caixaHeight -= 50;
        caixaWidth -= 50;
        caixa.style.height = caixaHeight + "px";
        caixa.style.width = caixaWidth + "px";
    }

    if (event.key == "Backspace") {
        texto.innerText = "";
    }
    
    console.log("Você apertou a tecla " + event.key);

});
 