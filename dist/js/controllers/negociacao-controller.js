import { DiasSemana } from "../models/enum/dias-semana.js";
import { Negociacao } from "../models/negociacao.js";
import { Negociacoes } from "../models/negociacoes.js";
import { MensagemView } from "../views/mensagem-view.js";
import { NegociacoesView } from "../views/negociacoes-view.js";
export class NegociacaoController {
    constructor() {
        this.negociacoes = new Negociacoes();
        this.negociacoesView = new NegociacoesView("#negociacoes-view", true);
        this.mensagemView = new MensagemView("#mensagem-view");
        this.inputData = document.querySelector("#data");
        this.inputQuantidade = document.querySelector("#quantidade");
        this.inputValor = document.querySelector("#valor");
        this.negociacoesView.update(this.negociacoes);
    }
    adiciona() {
        const negociacaoCriada = Negociacao.criaNegociacaoDe(this.inputData.value, this.inputQuantidade.value, this.inputValor.value);
        if (this.ehDiaUtil(negociacaoCriada.data)) {
            this.negociacoes.adicionaNegociacao(negociacaoCriada);
            this.limparFormulario();
            this.atualizaView();
        }
        else {
            this.mensagemView.update("Apenas negociações em dias úteis são aceitas!");
        }
    }
    limparFormulario() {
        this.inputData.value = "";
        this.inputQuantidade.value = "";
        this.inputValor.value = "";
        this.inputData.focus();
    }
    atualizaView() {
        this.negociacoesView.update(this.negociacoes);
        this.mensagemView.update("Negociação adicionada com sucesso!");
    }
    ehDiaUtil(data) {
        return data.getDay() > DiasSemana.DOMINGO && data.getDay() < DiasSemana.SABADO;
    }
}
