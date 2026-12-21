// Progressive enhancement: each .quick-item is a complete discovery record.
// The static articles remain readable if JavaScript is unavailable.
(() => {
    const carousel = document.querySelector('[data-discoveries]');
    if (!carousel) return;
    const items = Array.from(carousel.querySelectorAll('.quick-item'));
    const controls = carousel.querySelector('.quick-controls');
    const previous = controls.querySelector('[data-step="-1"]');
    const next = controls.querySelector('[data-step="1"]');
    const position = controls.querySelector('.quick-position');
    const dots = controls.querySelector('.quick-dots');
    const status = carousel.querySelector('[role="status"]');
    if (items.length < 2) return;

    let current = 0;
    const markers = items.map(() => {
        const dot = document.createElement('span');
        dots.append(dot);
        return dot;
    });

    function show(index, announce = true) {
        current = (index + items.length) % items.length;
        items.forEach((item, i) => {
            item.hidden = i !== current;
            markers[i].classList.toggle('is-current', i === current);
        });
        position.textContent = `${String(current + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
        if (announce) {
            status.textContent = `Discovery ${current + 1} of ${items.length}: ${items[current].querySelector('h3').textContent}`;
        }
    }

    previous.addEventListener('click', () => show(current - 1));
    next.addEventListener('click', () => show(current + 1));
    // Handle arrows only on the navigation controls; leave page scroll and links alone.
    controls.addEventListener('keydown', (event) => {
        if (event.target !== previous && event.target !== next) return;
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            show(current + (event.key === 'ArrowLeft' ? -1 : 1));
        }
    });

    show(0, false);
    controls.hidden = false;
})();
