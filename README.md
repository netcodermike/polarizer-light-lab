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

## Light balance (browser)

Compare transmitted and blocked intensity as the analyzer rotates.

Choose **Capture A** below the workspace, adjust the controls, then choose **Capture B**. The two snapshots stay fixed while you experiment. Replace B to try another variation. A new A starts a fresh pair. Clear pair discards both without changing the current view. Captures are local to this page and disappear on reload.

![Two captured browser results](docs/comparison.webp)
