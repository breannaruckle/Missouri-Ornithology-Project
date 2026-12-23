/* Section 04 interactive controls. One state drives both control groups. */
(() => {
    const root = document.querySelector('.forest-layers');
    if (!root) return;
    const {layers, birds} = FOREST_LAYER_DATA;
    const headings = ['Habitat Structure','Feeding Strategies','Nesting Behavior','Ecological Relationships'];
    const icons = [
        '<path d="M12 3 5 12h4l-5 6h16l-5-6h4zM12 18v3"/>',
        '<path d="M12 8c-3 0-5 2-5 5v2a5 5 0 0 0 10 0v-2c0-3-2-5-5-5zM10 8 8 5m6 3 2-3M7 12 4 10m13 2 3-2M7 16l-3 2m13-2 3 2M12 9v11"/>',
        '<path d="M3 13c2 6 6 8 9 8s7-2 9-8M3 13l18 3M3 16l18-3M8 12c-1-3 0-6 2-7s4 2 3 5m1-1c1-4 4-5 5-2s-1 5-2 6"/>',
        '<path d="M12 20c0-6 3-10 8-12M12 20C11 13 7 9 3 8M12 14c5 0 8-3 8-9-6 0-9 3-8 9zM12 16C6 16 3 13 3 7c6 0 9 4 9 9z"/>'
    ];
    const el = (tag, cls, content) => {
        const node = document.createElement(tag);
        if (cls) node.className = cls;
        if (content) node.textContent = content;
        return node;
    };
    const link = (name, url, cls) => {
        const a = el('a', cls, name);
        a.href = url;
        return a;
    };
    const controls = [...root.querySelectorAll('button[data-forest-layer]')];
    function select(id, announce = true) {
        const layer = layers.find(item => item.id === id);
        if (!layer) return;
        controls.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.forestLayer === id)));
        root.querySelector('#forest-layer-title').textContent = layer.name;
        root.querySelector('.forest-layer-summary').textContent = layer.intro;
        root.querySelector('.forest-layer-facts').replaceChildren(...layer.details.map((text, index) => {
            const fact = el('div','forest-layer-fact');
            const icon = el('span','forest-layer-icon');
            icon.setAttribute('aria-hidden','true');
            icon.innerHTML = '<svg viewBox="0 0 24 24" focusable="false">' + icons[index] + '</svg>';
            const copy = el('div');
            copy.append(el('h4','',headings[index]), el('p','',text));
            fact.append(icon,copy);
            return fact;
        }));
        root.querySelector('.forest-layer-birds').replaceChildren(...layer.birds.map(key => {
            const bird = birds[key], figure = el('figure'), image = el('img');
            image.src = bird.image; image.alt = bird.alt; image.width = 760; image.height = 570;
            const caption = el('figcaption'), guide = link(bird.link,bird.href,'forest-layer-bird-link');
            guide.setAttribute('aria-label',bird.link + ': ' + bird.name);
            const credit = el('p','forest-layer-credit');
            credit.append(link(bird.author,bird.source), document.createTextNode(' · '),link(bird.license,bird.licenseUrl));
            caption.append(el('span','forest-layer-bird-name',bird.name), guide,credit);
            figure.append(image,caption);
            return figure;
        }));
        const references = root.querySelector('.forest-layer-references'), ul = el('ul');
        layer.refs.forEach(([name,url]) => { const li = el('li'); li.append(link(name,url)); ul.append(li); });
        references.replaceChildren(el('strong','','Scientific sources'),ul);
        if (announce) root.querySelector('.forest-layer-status').textContent = layer.name + ' selected.';
    }
    controls.forEach(button => button.addEventListener('click', () => select(button.dataset.forestLayer)));
    for (const group of root.querySelectorAll('.forest-layer-controls,.forest-layer-hotspots')) {
        const buttons = [...group.querySelectorAll('button')];
        group.addEventListener('keydown',event => {
            const index = buttons.indexOf(event.target);
            if(index < 0) return;
            let target;
            if (event.key === 'ArrowRight' || event.key === 'ArrowDown') target = (index + 1) % buttons.length;
            else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') target = (index + buttons.length - 1) % buttons.length;
            else if (event.key === 'Home') target = 0;
            else if (event.key === 'End') target = buttons.length - 1;
            else return;
            event.preventDefault(); buttons[target].focus(); select(buttons[target].dataset.forestLayer);
        });
    }
    select(layers[0].id,false);
})();
