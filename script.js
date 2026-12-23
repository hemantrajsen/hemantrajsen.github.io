(() => {
    const lightbox = document.getElementById("demo-lightbox");
    if (!lightbox) return;

    const imgEl = document.getElementById("lightbox-img");
    const titleEl = document.getElementById("lightbox-title");
    const captionEl = document.getElementById("lightbox-caption");
    const counterEl = document.getElementById("lightbox-counter");
    const closeBtn = lightbox.querySelector(".lightbox-close");
    const prevBtn = lightbox.querySelector(".lightbox-prev");
    const nextBtn = lightbox.querySelector(".lightbox-next");

    let activeGroup = [];
    let activeIndex = 0;

    function getCaption(img) {
        const figure = img.closest("figure");
        if (figure) {
            const title = figure.querySelector("figcaption strong")?.textContent?.trim() || "";
            const desc = figure.querySelector("figcaption span")?.textContent?.trim() || "";
            return { title: title || img.alt || "Demo Preview", desc };
        }
        return { title: img.alt || "App Screenshot", desc: "" };
    }

    function renderSlide() {
        const current = activeGroup[activeIndex];
        if (!current) return;
        const { title, desc } = getCaption(current);
        imgEl.src = current.getAttribute("src");
        imgEl.alt = current.alt || title;
        titleEl.textContent = title;
        captionEl.textContent = desc;
        counterEl.textContent = `${activeIndex + 1} / ${activeGroup.length}`;
        const hasMultiple = activeGroup.length > 1;
        prevBtn.style.display = hasMultiple ? "flex" : "none";
        nextBtn.style.display = hasMultiple ? "flex" : "none";
    }

    function openLightbox(img) {
        const gallery = img.closest("ul");
        activeGroup = gallery
            ? Array.from(gallery.querySelectorAll("img"))
            : [img];
        activeIndex = Math.max(0, activeGroup.indexOf(img));
        renderSlide();
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        closeBtn.focus();
    }

    function closeLightbox() {
        lightbox.classList.remove("is-open");
        lightbox.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
    }

    function stepSlide(delta) {
        if (!activeGroup.length) return;
        activeIndex = (activeIndex + delta + activeGroup.length) % activeGroup.length;
        renderSlide();
    }

    const galleryImages = document.querySelectorAll(
        ".project-img-wide img, .project-img img, .project-img1 img"
    );

    galleryImages.forEach((img) => {
        img.setAttribute("tabindex", "0");
        img.setAttribute("role", "button");
        img.setAttribute("aria-label", `Open larger view: ${img.alt || "Demo screenshot"}`);

        img.addEventListener("click", () => openLightbox(img));
        img.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openLightbox(img);
            }
        });
    });

    closeBtn.addEventListener("click", closeLightbox);
    prevBtn.addEventListener("click", () => stepSlide(-1));
    nextBtn.addEventListener("click", () => stepSlide(1));

    lightbox.addEventListener("click", (event) => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", (event) => {
        if (!lightbox.classList.contains("is-open")) return;
        if (event.key === "Escape") closeLightbox();
        else if (event.key === "ArrowLeft") stepSlide(-1);
        else if (event.key === "ArrowRight") stepSlide(1);
    });
})();
