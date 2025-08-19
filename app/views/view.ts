export abstract class View<T> {
    public constructor(seletor: string, escapar?: boolean) {
        const elementoHTML = document.querySelector(seletor);
        
        if (elementoHTML) {
            this.elemento = elementoHTML as HTMLElement;
        } else {
            throw new Error(`Seletor ${seletor} não existe no DOM!`);
        }

        if (escapar) {
            this.escapar = escapar;
        }
    }

    protected elemento: HTMLElement;
    private escapar: boolean = false;

    protected abstract template(model: T): string;

    public update(model: T): void {
        let template: string = this.template(model);
        
        if (this.escapar) {
            template = template.replace(/<script>[\s\S]*?<\/script>/, '');
        }

        this.elemento.innerHTML = template;
    }
}