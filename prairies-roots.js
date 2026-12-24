(() => {
    'use strict';
    const exhibit = document.querySelector('[data-pr-exhibit]');
    if (!exhibit) return;
    const buttons = [...exhibit.querySelectorAll('button[data-pr-zone]')];
    const panels = [...exhibit.querySelectorAll('.pr-panel')];
    const art = exhibit.querySelector('.pr-art');
    const status = exhibit.querySelector('[data-pr-status]');
    const names = {above:'Above the Grasses',among:'Among the Grasses',ground:'At Ground Level',surface:'Beneath the Surface'};
    function select(zone) {
        if (!Object.hasOwn(names,zone)) return;
        buttons.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.prZone === zone)));
        panels.forEach(panel => {
            const active = panel.id === 'pr-panel-' + zone;
            panel.hidden = !active;
            panel.inert = !active;
        });
        art.dataset.prActive = zone;
        status.textContent = 'Selected: ' + names[zone];
    }
    buttons.forEach(button => button.addEventListener('click',() => select(button.dataset.prZone)));
    select('surface');
})();
