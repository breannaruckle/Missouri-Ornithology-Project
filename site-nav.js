(() => {
    const host = document.getElementById("nav-placeholder");
    if (!host) return;

    fetch(new URL("nav.html", document.baseURI))
        .then(response => {
            if (!response.ok) throw new Error("Navigation unavailable");
            return response.text();
        })
        .then(markup => {
            host.innerHTML = markup;
            const nav = host.querySelector(".phase-nav");
            const mobile = nav.querySelector(".phase-mobile-toggle");
            const links = nav.querySelector(".phase-links");
            const buttons = [...nav.querySelectorAll(".phase-sub-toggle")];
            const compact = window.matchMedia("(max-width: 760px)");
            const main = document.querySelector("main");
            if (main) {
                main.tabIndex = -1;
                host.querySelector(".phase-skip").href = "#" + main.id;
            }

            const current = new URL(location.href);
            const page = url => url.pathname.split("/").pop() || "index.html";
            const anchors = [...links.querySelectorAll("a")];
            const filter = current.searchParams.get("type");
            const exact = anchors.find(anchor =>
                page(new URL(anchor.href)) === page(current) &&
                new URL(anchor.href).searchParams.get("type") === filter
            );
            const parent = anchors.find(anchor =>
                page(new URL(anchor.href)) === page(current) && !new URL(anchor.href).search
            );
            const active = exact || parent;
            if (active) {
                active.setAttribute("aria-current", "page");
                const group = active.closest(".phase-group");
                if (group) group.classList.add("is-current");
            }

            let openSubmenu = null;
            const setSubmenu = (button, expanded) => {
                button.setAttribute("aria-expanded", String(expanded));
                document.getElementById(button.getAttribute("aria-controls")).hidden = !expanded;
            };
            const closeSubmenu = (returnFocus = false) => {
                if (!openSubmenu) return;
                const toggle = openSubmenu;
                openSubmenu = null;
                setSubmenu(toggle, false);
                if (returnFocus) toggle.focus();
            };
            const setMobile = expanded => {
                mobile.setAttribute("aria-expanded", String(expanded));
                links.hidden = compact.matches && !expanded;
                if (!expanded) closeSubmenu();
            };

            buttons.forEach(button => button.addEventListener("click", () => {
                const shouldOpen = openSubmenu !== button;
                closeSubmenu();
                if (shouldOpen) {
                    openSubmenu = button;
                    setSubmenu(button, true);
                }
            }));
            mobile.addEventListener("click", () => setMobile(links.hidden));
            compact.addEventListener("change", () => {
                const focusInLinks = links.contains(document.activeElement);
                setMobile(false);
                if (compact.matches && focusInLinks) mobile.focus();
            });
            document.addEventListener("click", event => {
                if (openSubmenu && !openSubmenu.closest(".phase-group").contains(event.target)) closeSubmenu();
                if (compact.matches && !nav.contains(event.target)) setMobile(false);
            });
            nav.addEventListener("focusout", event => {
                if (!event.relatedTarget) return;
                if (!compact.matches && openSubmenu && !openSubmenu.closest(".phase-group").contains(event.relatedTarget)) closeSubmenu();
                if (compact.matches && !nav.contains(event.relatedTarget)) setMobile(false);
            });
            nav.addEventListener("keydown", event => {
                if (event.key !== "Escape") return;
                if (openSubmenu) {
                    event.preventDefault();
                    closeSubmenu(true);
                } else if (compact.matches && !links.hidden) {
                    event.preventDefault();
                    setMobile(false);
                    mobile.focus();
                }
            });
            setMobile(false);
        })
        .catch(() => { /* Keep the inline landing-page links if the fragment cannot load. */ });
})();
