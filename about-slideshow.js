(() => {
    const gallery = document.querySelector(".about-slideshow");
    if (!gallery) return;
    const slides = [
    {
        "src": "images/about-feeder/feeder-01.webp",
        "alt": "A red male cardinal and a Blue Jay sit opposite each other on a seed tray, both with open beaks."
    },
    {
        "src": "images/about-feeder/feeder-02.webp",
        "alt": "The folded wing of a Blue Jay shows blue, black, and white feather markings."
    },
    {
        "src": "images/about-feeder/feeder-03.webp",
        "alt": "A Blue Jay perches on the edge of the tray with a peanut in its shell held in its bill."
    },
    {
        "src": "images/about-feeder/feeder-04.webp",
        "alt": "A Blue Jay holds food in its bill with a snowy yard behind it."
    },
    {
        "src": "images/about-feeder/feeder-05.webp",
        "alt": "A red cardinal with a black face and orange bill perches over the seeds."
    },
    {
        "src": "images/about-feeder/feeder-06.webp",
        "alt": "A tan cardinal with an orange bill and red accents sits at the feeder."
    },
    {
        "src": "images/about-feeder/feeder-07.webp",
        "alt": "A barred bird of prey perches above leafy branches under a blue sky."
    },
    {
        "src": "images/about-feeder/feeder-08.webp",
        "alt": "A Blue Jay looks over its shoulder, showing its folded wings and long tail."
    },
    {
        "src": "images/about-feeder/feeder-09.webp",
        "alt": "A dark speckled bird faces a Blue Jay across the seed tray."
    },
    {
        "src": "images/about-feeder/feeder-10.webp",
        "alt": "Two Blue Jays perch on the feeder rim, one holding a bite of food."
    },
    {
        "src": "images/about-feeder/feeder-11.webp",
        "alt": "Two Blue Jays face one another in front of the tray while another is in the background."
    },
    {
        "src": "images/about-feeder/feeder-12.webp",
        "alt": "Sunlight catches the feathers of two Blue Jays standing side by side at a seed tray."
    },
    {
        "src": "images/about-feeder/feeder-13.webp",
        "alt": "Two Blue Jays stand at the feeder, with a red cardinal visible behind them."
    },
    {
        "src": "images/about-feeder/feeder-14.webp",
        "alt": "One Blue Jay approaches the tray as two others face it from the rim."
    },
    {
        "src": "images/about-feeder/feeder-15.webp",
        "alt": "A speckled bird lifts above the tray with a Blue Jay just to its left."
    },
    {
        "src": "images/about-feeder/feeder-16.webp",
        "alt": "A dark bird and a Blue Jay are caught in the air above a seed tray."
    }
];
    const stage = gallery.querySelector(".slideshow-stage");
    const photo = stage.querySelector("img");
    const announcement = gallery.querySelector(".slideshow-announcement");
    const dialog = gallery.querySelector("dialog");
    const enlarged = dialog.querySelector("img");
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    const readyImages = new Map();

    let current = 0;
    let request = 0;
    let timer;
    let visible = false;
    let hovered = false;
    let keyboardPause = false;
    let loading = false;

    function preload(slide) {
        if (readyImages.has(slide.src)) return readyImages.get(slide.src);
        const image = new Image();
        image.src = slide.src;
        const ready = image.decode().then(() => image, error => {
            readyImages.delete(slide.src);
            throw error;
        });
        readyImages.set(slide.src, ready);
        return ready;
    }

    function schedule() {
        clearTimeout(timer);
        if (visible && !loading && !hovered && !keyboardPause && !dialog.open &&
            !document.hidden && !reducedMotion.matches && !gallery.querySelector(":focus-visible")) {
            timer = setTimeout(() => show(current + 1, false), 5500);
        }
    }

    async function show(index, manual) {
        clearTimeout(timer);
        current = (index + slides.length) % slides.length;
        const sequence = ++request;
        const slide = slides[current];
        loading = true;
        try {
            await preload(slide);
            if (sequence !== request) return;
            photo.src = slide.src;
            photo.alt = slide.alt;
            stage.setAttribute("aria-label", "Enlarge photo: " + slide.alt);
            if (manual) announcement.textContent = slide.alt;
            if (!reducedMotion.matches) {
                photo.getAnimations().forEach(animation => animation.cancel());
                photo.animate([{opacity: .68}, {opacity: 1}], {duration: 350, easing: "ease-out"});
            }
            preload(slides[(current + 1) % slides.length]).catch(() => {});
        } catch {
            if (manual && sequence === request) announcement.textContent = "That photo could not load.";
        } finally {
            if (sequence === request) {
                loading = false;
                schedule();
            }
        }
    }

    gallery.querySelector(".slideshow-prev").addEventListener("click", () => show(current - 1, true));
    gallery.querySelector(".slideshow-next").addEventListener("click", () => show(current + 1, true));
    gallery.addEventListener("keydown", event => {
        if (dialog.open) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            show(current + (event.key === "ArrowRight" ? 1 : -1), true);
        } else if (event.key.toLowerCase() === "p") {
            keyboardPause = !keyboardPause;
            announcement.textContent = keyboardPause ? "Automatic rotation paused." : "Automatic rotation enabled.";
            schedule();
        }
    });
    gallery.addEventListener("focusin", schedule);
    gallery.addEventListener("focusout", () => requestAnimationFrame(schedule));
    stage.addEventListener("pointerenter", event => {
        if (event.pointerType === "mouse") { hovered = true; schedule(); }
    });
    stage.addEventListener("pointerleave", () => { hovered = false; schedule(); });
    stage.addEventListener("click", () => {
        enlarged.src = photo.src;
        enlarged.alt = photo.alt;
        dialog.showModal();
        schedule();
    });
    dialog.querySelector("button").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
        if (event.target !== dialog) return;
        const r = dialog.getBoundingClientRect();
        if (event.clientX < r.left || event.clientX > r.right ||
            event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
    dialog.addEventListener("close", () => {
        enlarged.removeAttribute("src");
        stage.focus({preventScroll: true});
        schedule();
    });

    document.addEventListener("visibilitychange", schedule);
    reducedMotion.addEventListener("change", schedule);
    new IntersectionObserver(entries => {
        visible = entries[0].isIntersecting;
        if (visible && !reducedMotion.matches) preload(slides[(current + 1) % slides.length]).catch(() => {});
        schedule();
    }, {threshold: .25}).observe(stage);
})();
