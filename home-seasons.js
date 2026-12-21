(() => {
    const selector = document.querySelector(".home-season-tabs");
    if (!selector) return;

    const tabs = [...selector.querySelectorAll("button[data-season]")];
    const panels = tabs.map(tab => document.getElementById(tab.dataset.season));
    if (!tabs.length || panels.some(panel => !panel)) return;

    function select(index, moveFocus = false) {
        tabs.forEach((tab, position) => {
            const selected = index === position;
            tab.setAttribute("aria-selected", String(selected));
            tab.tabIndex = selected ? 0 : -1;
            panels[position].hidden = !selected;
        });
        if (moveFocus) tabs[index].focus();
    }

    selector.setAttribute("role", "tablist");
    tabs.forEach((tab, index) => {
        tab.setAttribute("role", "tab");
        tab.setAttribute("aria-controls", panels[index].id);
        panels[index].setAttribute("role", "tabpanel");
        panels[index].setAttribute("aria-labelledby", tab.id);
        panels[index].tabIndex = 0;
        tab.addEventListener("click", () => select(index));
        tab.addEventListener("keydown", event => {
            let next;
            switch (event.key) {
                case "ArrowRight": next = (index + 1) % tabs.length; break;
                case "ArrowLeft": next = (index + tabs.length - 1) % tabs.length; break;
                case "Home": next = 0; break;
                case "End": next = tabs.length - 1; break;
                default: return;
            }
            event.preventDefault();
            select(next, true);
        });
    });
    select(0);
    selector.hidden = false;
})();
