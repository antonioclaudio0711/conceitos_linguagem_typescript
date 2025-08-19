export class Negociacoes {
    constructor() {
        this.negociacoes = [];
    }
    get listaNegociacoes() {
        return this.negociacoes;
    }
    adicionaNegociacao(negociacao) {
        this.negociacoes.push(negociacao);
    }
}
