export class Negociacao {
    public constructor(
        private _data: Date,
        public readonly quantidade: number,
        public readonly valor: number
    ) { };

    public get data(): Date {
        const data: Date = new Date(this._data.getTime());
        return data;
    }

    public get volume(): number {
        let volume: number = this.quantidade * this.valor;
        return volume;
    }

    public static criaNegociacaoDe(dataString: string, quantidadeString: string, valorString: string): Negociacao {
        const expressaoRegular: RegExp = /-/g;
        const data: Date = new Date(dataString.replace(expressaoRegular, ","));
        const quantidade: number = parseInt(quantidadeString);
        const valor: number = parseFloat(valorString);

        return new Negociacao(data, quantidade, valor);
    }
}