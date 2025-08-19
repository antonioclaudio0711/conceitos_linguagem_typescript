import { NegociacaoController } from "./controllers/negociacao-controller.js";
const negociacaoController = new NegociacaoController();
const formulario = document.querySelector(".form");
if (formulario) {
    formulario.addEventListener("submit", (event) => {
        event.preventDefault();
        negociacaoController.adiciona();
    });
}
else {
    throw new Error("Não foi possível inicializar a aplicação. Verifiquei a existência do componente .form!");
}
