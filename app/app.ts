import { NegociacaoController } from "./controllers/negociacao-controller.js";

// const variavelComMaisDeUmTipo: string | number | boolean = false;

const negociacaoController: NegociacaoController = new NegociacaoController();

const formulario: HTMLFormElement | null = document.querySelector(".form");

if (formulario) {
    formulario.addEventListener("submit", (event: Event) => {
        event.preventDefault();
        negociacaoController.adiciona();
    }
    )
} else {
    throw new Error("Não foi possível inicializar a aplicação. Verifiquei a existência do componente .form!");
}




