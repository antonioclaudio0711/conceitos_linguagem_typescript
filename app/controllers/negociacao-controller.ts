import { DiasSemana } from "../models/enum/dias-semana.js";
import { Negociacao } from "../models/negociacao.js";
import { Negociacoes } from "../models/negociacoes.js";
import { MensagemView } from "../views/mensagem-view.js";
import { NegociacoesView } from "../views/negociacoes-view.js";

export class NegociacaoController {
    public constructor() {
        this.inputData = <HTMLInputElement>document.querySelector("#data");
        this.inputQuantidade = document.querySelector("#quantidade") as HTMLInputElement;
        this.inputValor = document.querySelector("#valor") as HTMLInputElement;
        this.negociacoesView.update(this.negociacoes);
    }

    private inputData: HTMLInputElement;
    private inputQuantidade: HTMLInputElement;
    private inputValor: HTMLInputElement;

    private negociacoes: Negociacoes = new Negociacoes();
    // private listaNegociacoes: readonly Negociacao[];

    private negociacoesView: NegociacoesView = new NegociacoesView("#negociacoes-view", true);
    private mensagemView: MensagemView = new MensagemView("#mensagem-view");

    public adiciona(): void {
        const negociacaoCriada: Negociacao = Negociacao.criaNegociacaoDe(this.inputData.value, this.inputQuantidade.value, this.inputValor.value);
        
        if (this.ehDiaUtil(negociacaoCriada.data)) {
            this.negociacoes.adicionaNegociacao(negociacaoCriada);

            this.limparFormulario();

            this.atualizaView();
        } else {
            this.mensagemView.update("Apenas negociações em dias úteis são aceitas!");
        }
    }

    private limparFormulario(): void {
        this.inputData.value = "";
        this.inputQuantidade.value = "";
        this.inputValor.value = "";

        this.inputData.focus();
    }

    private atualizaView() {
        this.negociacoesView.update(this.negociacoes);
        this.mensagemView.update("Negociação adicionada com sucesso!");
    }

    private ehDiaUtil(data: Date): boolean {
        return data.getDay() > DiasSemana.DOMINGO && data.getDay() < DiasSemana.SABADO;
    }
}