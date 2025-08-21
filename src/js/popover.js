export class Popover {
    constructor() {
        this._popovers = [];
    }

    get popovers() {
        return this._popovers;
    }

    showPopover({title="", message, element}) {
        if (this.popovers.find(p => p.element === element)) this.removePopover(element);

        const popoverElement = document.createElement("div");

        popoverElement.classList.add('popover');
        popoverElement.style.position = "absolute";
        popoverElement.innerHTML = `
                                    <h3 class="popover-header">${title}</h3>
                                    <div class="popover-body">${message}</div>
                                    <div class="arrow"></div>
                                    `;

        this._popovers.push({
            element,
            tooltip: popoverElement
        })

        document.body.appendChild(popoverElement);

        const { left, top } = element.getBoundingClientRect();

        popoverElement.style.top = `calc(${top - popoverElement.offsetHeight}px - .5rem)`;
        popoverElement.style.left = left + element.offsetWidth / 2 - popoverElement.offsetWidth / 2 + 'px';
    }

    removePopover(element) {
        const popover = this.popovers.find(p => p.element === element);

        document.body.removeChild(popover.tooltip);

        this._popovers = this.popovers.filter(p => p.element !== element);
    }
}