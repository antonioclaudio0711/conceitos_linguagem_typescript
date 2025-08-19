import { Negociacao } from "./negociacao.js";

export class Negociacoes {
    public constructor() {}

    public readonly negociacoes: Array<Negociacao> = [];
    // private _negociacoes: Negociacao[] = [];

    public get listaNegociacoes(): Array<Negociacao> {
        return this.negociacoes;
    }

    public adicionaNegociacao(negociacao: Negociacao): void {
        this.negociacoes.push(negociacao);
    }
}