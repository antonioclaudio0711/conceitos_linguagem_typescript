import { Negociacoes } from "../models/negociacoes.js";
import { View } from "./view.js";

export class NegociacoesView extends View<Negociacoes> {
    constructor(seletor: string, escapar?: boolean) {
        super(seletor, escapar);
    }

    protected template(modelNegociacoes: Negociacoes): string {
        return `
            <table class="table table-hover table-bordered">
                <thead>
                    <tr>
                        <th>DATA</th>
                        <th>QUANTIDADE</th>
                        <th>VALOR</th>
                    </tr>
                </thead>
                <tbody>
                    ${modelNegociacoes.listaNegociacoes.map(negociacao => {
                        return `
                            <tr>
                                <td>${this.formataDataNegociacao(negociacao.data)}</td>
                                <td>${negociacao.quantidade}</td>
                                <td>${negociacao.valor}</td>
                            </tr>
                        `;
                    }).join("")}
                </tbody>
            </table>
        `;
    }

    private formataDataNegociacao(data: Date): string {
        let dataNegociacao: string = new Intl.DateTimeFormat().format(data);
        return dataNegociacao;
    }
}