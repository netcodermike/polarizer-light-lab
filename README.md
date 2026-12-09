# Polarizer Light Lab

Adjust two polarizers to see how their relative angle controls transmitted light.

![Running demo](docs/demo.webp)

[Open the browser app](https://surfingcoder.com/apps/polarizer-light-lab/)

## Run locally

Run the following command in this repository and open [localhost:8000](http://localhost:8000).

    python -m http.server 8000

The simulation uses Malus’s law, I = I₀ cos²(θ). The first arrow represents already-polarized incident light. The model assumes an ideal second polarizer and omits wavelength, reflections and material losses.

Set a target fraction of the incoming intensity to find both matching orientations between 0° and 180°. The dashed line and purple markers show the intersections on the curve.

## Verify

Run the following command with Node.js 22 or newer.

    node --test
