// Positions are measured from the sun at (0, 0). x grows to the right, y grows downwards.

import type { CategoryId } from "../data/career";

export interface Point {
    x: number;
    y: number;
}

export interface PlanetData {
    category: CategoryId;
    /** Distance from the sun. */
    orbit: number;
    /** Where on the orbit, in degrees clockwise. 0 is to the right of the sun. */
    angle: number;
    /** Radius. */
    size: number;
    look: "bands" | "craters" | "ring" | "plain";
    nameIs: "above" | "below";
    /** Where the rocket parks, measured from the planet: [x, y]. */
    parking: [number, number];
}

export const planets: PlanetData[] = [
    {
        category: "software",
        orbit: 118,
        angle: 142,
        size: 32,
        look: "bands",
        nameIs: "below",
        parking: [-86, -50],
    },
    {
        category: "leadership",
        orbit: 188,
        angle: -48,
        size: 20,
        look: "craters",
        nameIs: "above",
        parking: [56, 22],
    },
    {
        category: "education",
        orbit: 256,
        angle: 34,
        size: 22,
        look: "ring",
        nameIs: "below",
        parking: [-82, -8],
    },
    {
        category: "military",
        orbit: 318,
        angle: -134,
        size: 11,
        look: "plain",
        nameIs: "above",
        parking: [48, 26],
    },
];

export const homePlanet = planets[0];

/** The angle of the parked rocket, in degrees. 0 is straight up. */
export const ROCKET_TILT = 28;

/** The orbits are ovals: this is their height compared to their width. */
export const SLANT = 0.72;

export function planetFor(category: CategoryId) {
    return planets.find((planet) => planet.category === category)!;
}

/** Where a planet is. Give an angle to find another place on its orbit. */
export function positionOf(planet: PlanetData, angle = planet.angle) {
    const radians = (angle * Math.PI) / 180;
    return {
        x: Math.round(planet.orbit * Math.cos(radians)),
        y: Math.round(planet.orbit * Math.sin(radians) * SLANT),
    };
}

export function parkingAt(planet: PlanetData, angle = planet.angle) {
    const { x, y } = positionOf(planet, angle);
    return { x: x + planet.parking[0], y: y + planet.parking[1] };
}

export function closestPlanet(point: Point) {
    const distanceTo = (planet: PlanetData) => {
        const { x, y } = positionOf(planet);
        return Math.hypot(point.x - x, point.y - y);
    };
    return planets.reduce((a, b) => (distanceTo(b) < distanceTo(a) ? b : a));
}

/** A position written as CSS. */
export function translate({ x, y }: Point) {
    return `translate(${x}px, ${y}px)`;
}
