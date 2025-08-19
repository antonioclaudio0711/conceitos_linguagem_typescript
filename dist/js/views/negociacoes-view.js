import { View } from "./view.js";
export class NegociacoesView extends View {
    constructor(seletor, escapar) {
        super(seletor, escapar);
    }
    template(modelNegociacoes) {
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
    formataDataNegociacao(data) {
        let dataNegociacao = new Intl.DateTimeFormat().format(data);
        return dataNegociacao;
    }
}
