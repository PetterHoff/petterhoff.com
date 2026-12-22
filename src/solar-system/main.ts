import type { CategoryId } from "../data/career";
import { playOpening, stopOpening } from "./opening";
import { closestPlanet, homePlanet, planets, type PlanetData } from "./planets";
import { dragTo, parkAt, rocket, startDrag } from "./rocket";
import { drawStars } from "./stars";

const svg = document.querySelector<SVGSVGElement>(".solar-system svg")!;
const sections = [...document.querySelectorAll("section")];
const planetElements = planets.map(
    (planet) => svg.querySelector<SVGGElement>(`[data-planet="${planet.category}"]`)!,
);
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const smallScreen = matchMedia("(max-width: 860px)");

let rocketPlanet = homePlanet; // while dragging: the closest planet
let choosing = false; // the visitor is moving the rocket
let goingTo: CategoryId | null = null; // the page is scrolling here
let goingToTimer = 0;
let hovered: CategoryId | null = null;
let highlighted: CategoryId[] | null = null; // chosen in the tech stack

// ---------- Which planets are lit ----------

function categoryBeingRead() {
    const readingLine = innerHeight * 0.3;
    const section = sections.findLast((s) => s.getBoundingClientRect().top < readingLine);
    return planets.find((planet) => planet.category === section?.id)?.category;
}

/** The first line that fits wins. */
function categoriesToLight(): CategoryId[] {
    if (choosing) return [rocketPlanet.category];
    if (goingTo) return [goingTo];
    if (hovered) return [hovered];
    if (highlighted) return highlighted;
    return [categoryBeingRead() ?? homePlanet.category];
}

function updateLights() {
    const lit = categoriesToLight();
    planets.forEach((planet, i) => {
        planetElements[i].classList.toggle("lit", lit.includes(planet.category));
    });
}

function hover(category: CategoryId | null) {
    hovered = category;
    updateLights();
}

export function highlight(categories: CategoryId[] | null) {
    highlighted = categories;
    updateLights();
}

// ---------- Going to a planet ----------

function moveRocket(planet: PlanetData) {
    rocketPlanet = planet;
    parkAt(planet);
}

function goTo(planet: PlanetData) {
    stopOpening();
    choosing = false;
    hovered = null;
    goingTo = planet.category;
    rocket.classList.add("tried");
    moveRocket(planet);
    document.getElementById(planet.category)!.scrollIntoView();
    updateLights();

    clearTimeout(goingToTimer);
    goingToTimer = window.setTimeout(arrive, 1500);
}

function arrive() {
    goingTo = null;
    if (smallScreen.matches) moveRocket(homePlanet); // out of view, so ready for next time
    updateLights();
}

function cancelChoosing() {
    choosing = false;
    rocket.classList.remove("dragging");
    moveRocket(homePlanet);
    updateLights();
}

// ---------- Scrolling ----------

function onScroll() {
    if (scrollY > 10) stopOpening();
    hovered = null;

    const atTop = scrollY < innerHeight * 0.4;
    if (atTop && !goingTo && !choosing && rocketPlanet !== homePlanet) moveRocket(homePlanet);
    updateLights();
}

addEventListener("scroll", onScroll, { passive: true });

// ---------- Planets ----------

planets.forEach((planet, i) => {
    const element = planetElements[i];

    element.addEventListener("click", () => goTo(planet));
    element.addEventListener("keydown", (event) => {
        if (event.key === "Enter") goTo(planet);
    });
    element.addEventListener("pointerenter", (event) => {
        if (event.pointerType === "mouse") hover(planet.category);
    });
    element.addEventListener("pointerleave", () => hover(null));
    element.addEventListener("focus", () => {
        if (element.matches(":focus-visible")) hover(planet.category);
    });
    element.addEventListener("blur", () => hover(null));
});

// ---------- Dragging the rocket ----------

const isDragging = () => rocket.classList.contains("dragging");

/** Converts from pixels on the screen to positions in the drawing. */
function pointerPosition(event: PointerEvent) {
    const screenToDrawing = svg.getScreenCTM()!.inverse();
    return new DOMPoint(event.clientX, event.clientY).matrixTransform(screenToDrawing);
}

rocket.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || isDragging()) return;
    rocket.setPointerCapture(event.pointerId); // keeps following outside the rocket
    stopOpening();
    startDrag(pointerPosition(event));
    goingTo = null;
    choosing = true;
    updateLights();
});

rocket.addEventListener("pointermove", (event) => {
    if (!rocket.hasPointerCapture(event.pointerId)) return;
    const point = pointerPosition(event);
    dragTo(point);
    rocketPlanet = closestPlanet(point);
    updateLights();
});

rocket.addEventListener("pointerup", () => {
    if (!isDragging()) return;
    rocket.classList.remove("dragging");
    goTo(rocketPlanet);
});

rocket.addEventListener("pointercancel", cancelChoosing);

// ---------- Moving the rocket with the keyboard ----------

function chooseNext(step: number) {
    stopOpening();
    choosing = true;
    const next = planets.indexOf(rocketPlanet) + step + planets.length;
    moveRocket(planets[next % planets.length]);
    updateLights();
}

rocket.addEventListener("keydown", (event) => {
    if (["Enter", " "].includes(event.key)) goTo(rocketPlanet);
    else if (["ArrowRight", "ArrowDown"].includes(event.key)) chooseNext(1);
    else if (["ArrowLeft", "ArrowUp"].includes(event.key)) chooseNext(-1);
    else return;
    event.preventDefault(); // these keys would also scroll the page
});

rocket.addEventListener("blur", () => {
    if (choosing && !isDragging()) cancelChoosing();
});

// ---------- Start ----------

if (scrollY <= 10 && !reducedMotion.matches && !smallScreen.matches) {
    playOpening(planetElements, rocket);
}
drawStars();
addEventListener("resize", drawStars);
updateLights();
