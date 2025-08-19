export class View {
    constructor(seletor, escapar) {
        this.escapar = false;
        const elementoHTML = document.querySelector(seletor);
        if (elementoHTML) {
            this.elemento = elementoHTML;
        }
        else {
            throw new Error(`Seletor ${seletor} não existe no DOM!`);
        }
        if (escapar) {
            this.escapar = escapar;
        }
    }
    update(model) {
        let template = this.template(model);
        if (this.escapar) {
            template = template.replace(/<script>[\s\S]*?<\/script>/, '');
        }
        this.elemento.innerHTML = template;
    }
}
