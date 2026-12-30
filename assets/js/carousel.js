const carousel = document.querySelector('[data-carousel]');
const track = carousel.querySelector('.rb-carousel__track');
const slides = [...track.children];
const controls = carousel.querySelector('.rb-carousel__controls');
const positions = carousel.querySelector('.rb-carousel__positions');
const previous = carousel.querySelector('[data-previous]');
const next = carousel.querySelector('[data-next]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

let stops = [];
let active = 0;

function goTo(index) {
    if (index < 0 || index >= stops.length) return;
    track.scrollTo({
        left: stops[index],
        behavior: reducedMotion.matches ? 'instant' : 'smooth'
    });
}

function showActivePosition() {
    active = stops.reduce((closest, stop, index) =>
        Math.abs(stop - track.scrollLeft) < Math.abs(stops[closest] - track.scrollLeft)
            ? index
            : closest, 0);

    previous.setAttribute('aria-disabled', active === 0);
    next.setAttribute('aria-disabled', active >= stops.length - 1);
    [...positions.children].forEach((button, index) => {
        if (index === active) button.setAttribute('aria-current', 'true');
        else button.removeAttribute('aria-current');
    });
}

function measureStops() {
    const end = Math.max(0, track.scrollWidth - track.clientWidth);
    const first = slides[0]?.offsetLeft ?? 0;
    stops = slides.reduce((offsets, slide) => {
        const offset = Math.min(slide.offsetLeft - first, end);
        if (offsets.length === 0 || offset - offsets.at(-1) > 1) offsets.push(offset);
        return offsets;
    }, []);

    controls.hidden = stops.length < 2;
    if (positions.children.length !== stops.length) {
        positions.replaceChildren(...stops.map((_, index) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.setAttribute('aria-label', `Go to position ${index + 1} of ${stops.length}`);
            button.setAttribute('aria-controls', track.id);
            button.addEventListener('click', () => goTo(index));
            return button;
        }));
    }
    showActivePosition();
}

previous.addEventListener('click', () => goTo(active - 1));
next.addEventListener('click', () => goTo(active + 1));
track.addEventListener('scroll', showActivePosition, { passive: true });
track.addEventListener('keydown', (event) => {
    if (event.target !== track || stops.length < 2) return;
    const targets = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: stops.length - 1 };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    goTo(targets[event.key]);
});
new ResizeObserver(measureStops).observe(track);
measureStops();
