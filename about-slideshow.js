(() => {
    const gallery = document.querySelector(".about-slideshow");
    if (!gallery) return;

    const stage = gallery.querySelector(".slideshow-stage");
    const photo = stage.querySelector("img");
    const thumbStrip = gallery.querySelector(".slideshow-thumbnails");
    const thumbs = [...thumbStrip.querySelectorAll("button")];
    const caption = gallery.querySelector(".slideshow-caption");
    const count = gallery.querySelector(".slideshow-count");
    const toggle = gallery.querySelector(".slideshow-toggle");
    const announcement = gallery.querySelector(".slideshow-announcement");
    const dialog = gallery.querySelector("dialog");
    const enlarged = dialog.querySelector("img");
    const dialogCaption = dialog.querySelector("figcaption");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    let current = 0;
    let visible = false;
    let pointerOverPhoto = false;
    let focusPause = false;
    let playing = !reducedMotion.matches;
    let timer;

    function schedule() {
        clearTimeout(timer);
        if (playing && visible && !pointerOverPhoto && !focusPause && !dialog.open && !document.hidden) {
            timer = setTimeout(() => show(current + 1, false), 5500);
        }
    }

    function setPlaying(value) {
        playing = value;
        toggle.textContent = playing ? "Pause slideshow" : "Play slideshow";
        schedule();
    }

    function show(index, manual) {
        if (manual) setPlaying(false);
        current = (index + thumbs.length) % thumbs.length;
        const selected = thumbs[current];
        const slide = selected.querySelector("img");
        photo.src = slide.src;
        photo.alt = selected.dataset.alt;
        caption.textContent = selected.dataset.caption;
        count.textContent = (current + 1) + " / " + thumbs.length;
        stage.setAttribute("aria-label", "Enlarge photo " + (current + 1) + ": " + selected.dataset.caption);
        thumbs.forEach((thumb, i) => {
            if (i === current) thumb.setAttribute("aria-current", "true");
            else thumb.removeAttribute("aria-current");
        });
        const item = selected.getBoundingClientRect();
        const strip = thumbStrip.getBoundingClientRect();
        if (item.left < strip.left || item.right > strip.right) {
            thumbStrip.scrollLeft += item.left - strip.left - (strip.width - item.width) / 2;
        }
        if (manual) announcement.textContent = "Photo " + (current + 1) + " of " + thumbs.length + ": " + selected.dataset.caption;
        if (!reducedMotion.matches) {
            photo.getAnimations().forEach(animation => animation.cancel());
            photo.animate([{opacity: .65}, {opacity: 1}], {duration: 340});
        }
        schedule();
    }

    gallery.querySelector(".slideshow-prev").addEventListener("click", () => show(current - 1, true));
    gallery.querySelector(".slideshow-next").addEventListener("click", () => show(current + 1, true));
    thumbs.forEach((thumb, i) => thumb.addEventListener("click", () => show(i, true)));
    toggle.addEventListener("click", () => {
        focusPause = false;
        setPlaying(!playing);
    });
    gallery.addEventListener("keydown", event => {
        if (dialog.open || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        show(current + (event.key === "ArrowRight" ? 1 : -1), true);
    });
    gallery.addEventListener("focusin", () => { focusPause = true; schedule(); });
    gallery.addEventListener("focusout", event => {
        if (!gallery.contains(event.relatedTarget)) { focusPause = false; schedule(); }
    });
    stage.addEventListener("pointerenter", event => {
        if (event.pointerType === "mouse") { pointerOverPhoto = true; schedule(); }
    });
    stage.addEventListener("pointerleave", () => { pointerOverPhoto = false; schedule(); });

    stage.addEventListener("click", () => {
        enlarged.src = photo.src;
        enlarged.alt = photo.alt;
        dialogCaption.textContent = caption.textContent;
        dialog.showModal();
        schedule();
    });
    dialog.querySelector("button").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
        if (event.target === dialog) {
            const r = dialog.getBoundingClientRect();
            if (event.clientX < r.left || event.clientX > r.right ||
                event.clientY < r.top || event.clientY > r.bottom) dialog.close();
        }
    });
    dialog.addEventListener("close", () => {
        enlarged.removeAttribute("src");
        stage.focus({preventScroll: true});
        schedule();
    });

    document.addEventListener("visibilitychange", schedule);
    reducedMotion.addEventListener("change", () => { if (reducedMotion.matches) setPlaying(false); });
    new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
        schedule();
    }, {threshold: .25}).observe(stage);

    setPlaying(playing);
    show(0, false);
})();
