export class Negociacao {
    constructor(_data, quantidade, valor) {
        this._data = _data;
        this.quantidade = quantidade;
        this.valor = valor;
    }
    ;
    get data() {
        const data = new Date(this._data.getTime());
        return data;
    }
    get volume() {
        let volume = this.quantidade * this.valor;
        return volume;
    }
    static criaNegociacaoDe(dataString, quantidadeString, valorString) {
        const expressaoRegular = /-/g;
        const data = new Date(dataString.replace(expressaoRegular, ","));
        const quantidade = parseInt(quantidadeString);
        const valor = parseFloat(valorString);
        return new Negociacao(data, quantidade, valor);
    }
}
