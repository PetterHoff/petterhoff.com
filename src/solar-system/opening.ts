import { homePlanet, parkingAt, planets, positionOf, translate, type PlanetData } from "./planets";

const STEPS = 30;
const DEGREES = 80;

let animations: Animation[] = [];

/** Moves an element along its orbit, ending where it already is. */
function glideIntoPlace(element: SVGElement, planet: PlanetData, place: typeof positionOf) {
    const keyframes = Array.from({ length: STEPS + 1 }, (_, step) => {
        const angle = planet.angle - DEGREES * (1 - step / STEPS);
        return { transform: translate(place(planet, angle)), opacity: Math.min(1, step / 10) };
    });
    return element.animate(keyframes, { duration: 1800, easing: "cubic-bezier(0.2, 0.6, 0.2, 1)" });
}

export function playOpening(planetElements: SVGElement[], rocket: SVGElement) {
    animations = planets.map((planet, i) => glideIntoPlace(planetElements[i], planet, positionOf));
    animations.push(glideIntoPlace(rocket, homePlanet, parkingAt));
}

export function stopOpening() {
    animations.forEach((animation) => animation.cancel());
    animations = [];
}
