import { Popover } from "../popover";

const jsdom = require('jsdom')
const { JSDOM } = jsdom

test("Popover should appear", () => {
    global.document = (new JSDOM("", {url: "https://localhost:3000"})).window.document;
    const div = document.createElement("div");
    document.body.append(div);
    const popoverFactory = new Popover;
    const popover = {
        title: "Popover title",
        message: "And here's some amazing content. It's very engaging. Right?",
        element: div
    }
    popoverFactory.showPopover(popover);

    expect(document.querySelectorAll(".popover").length).toBe(1);
    expect(popoverFactory.popovers.length).toBe(1);
})

test("Popover should disappear", () => {
    global.document = (new JSDOM("", {url: "https://localhost:3000"})).window.document;
    const div = document.createElement("div");
    document.body.append(div);
    const popoverFactory = new Popover;
    const popover = {
        title: "Popover title",
        message: "And here's some amazing content. It's very engaging. Right?",
        element: div
    }
    popoverFactory.showPopover(popover);
    popoverFactory.removePopover(div);

    expect(document.querySelectorAll(".popover").length).toBe(0);
    expect(popoverFactory.popovers.length).toBe(0);
})

test("Popover should be rewrited", () => {
    global.document = (new JSDOM("", {url: "https://localhost:3000"})).window.document;
    const div = document.createElement("div");
    document.body.append(div);
    const popoverFactory = new Popover;
    const popover = {
        title: "Popover title",
        message: "And here's some amazing content. It's very engaging. Right?",
        element: div
    }
    popoverFactory.showPopover(popover);
    popover.title = undefined;
    popoverFactory.showPopover(popover);

    expect(document.querySelectorAll(".popover").length).toBe(1);
    expect(popoverFactory.popovers.length).toBe(1);
})