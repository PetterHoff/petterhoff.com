const STAR_COUNT = 150;

/** Gives the same random numbers every time, so the stars never move. */
function createRandom() {
    let seed = 7;
    return () => {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
    };
}

export function drawStars() {
    const canvas = document.querySelector<HTMLCanvasElement>("#sky")!;
    const scale = Math.min(devicePixelRatio || 1, 2); // sharp screens have more pixels
    canvas.width = innerWidth * scale;
    canvas.height = innerHeight * scale;

    const pen = canvas.getContext("2d");
    const smallScreen = innerWidth <= 860;
    if (smallScreen || !pen) return;

    const random = createRandom();

    for (let i = 0; i < STAR_COUNT; i++) {
        const x = innerWidth * (0.5 + random() * 0.5); // the right half of the window
        const y = random() * innerHeight;
        const opacity = 0.15 + random() * 0.5;
        const size = 0.4 + random() * 0.6;

        pen.fillStyle = `rgba(255, 255, 255, ${opacity})`;
        pen.beginPath();
        pen.arc(x * scale, y * scale, size * scale, 0, 2 * Math.PI);
        pen.fill();
    }
}
