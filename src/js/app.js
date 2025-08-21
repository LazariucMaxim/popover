import { Popover } from "./popover";

const popoverFactory = new Popover();
const button = document.createElement("button");
button.textContent = "Click to toogle popover";
document.body.append(button);
button.addEventListener("click", () => {
    const popover = {
        title: "Popover title",
        message: "And here's some amazing content. It's very engaging. Right?",
        element: button
    }
    if (popoverFactory.popovers.find(p => p.element === button)) {
        popoverFactory.removePopover(button);
    } else {
        popoverFactory.showPopover(popover);
    }
})