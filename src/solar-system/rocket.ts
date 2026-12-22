import { categoryName } from "../data/career";
import { parkingAt, planets, ROCKET_TILT, translate, type PlanetData, type Point } from "./planets";

export const rocket = document.querySelector<SVGGElement>(".rocket")!;
const drawing = rocket.querySelector<SVGGElement>(".rocket-drawing")!;

let angle = ROCKET_TILT;
let lastTurn: Point = { x: 0, y: 0 };

/** Turns the shortest way round to an angle, where 0 is straight up. */
function turnTo(newAngle: number) {
    angle += ((((newAngle - angle) % 360) + 540) % 360) - 180;
    drawing.style.transform = `rotate(${angle}deg)`;
}

/** The CSS makes the rocket glide to the planet. */
export function parkAt(planet: PlanetData) {
    turnTo(ROCKET_TILT);
    rocket.style.transform = translate(parkingAt(planet));
    rocket.setAttribute("aria-valuenow", `${planets.indexOf(planet) + 1}`);
    rocket.setAttribute("aria-valuetext", categoryName(planet.category));
}

export function startDrag(point: Point) {
    lastTurn = point;
    rocket.classList.add("dragging");
}

export function dragTo(point: Point) {
    rocket.style.transform = translate(point);
    rocket.classList.add("tried");

    const dx = point.x - lastTurn.x;
    const dy = point.y - lastTurn.y;
    if (Math.hypot(dx, dy) < 12) return; // turning on tiny movements makes it shake
    turnTo((Math.atan2(dy, dx) * 180) / Math.PI + 90);
    lastTurn = point;
}
