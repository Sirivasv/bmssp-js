# bmssp examples

A small gallery of standalone, copy-pasteable examples for the [`bmssp`](https://www.npmjs.com/package/bmssp)
package. Each file imports from the published package (`import { … } from "bmssp"`),
so after `npm install bmssp` you can run any of them directly:

```bash
node 01-basic.mjs
```

Or run the whole gallery at once (this is also the Docker image's default command):

```bash
node run-all.mjs
```

| File | Shows |
| --- | --- |
| [`01-basic.mjs`](01-basic.mjs) | `calculateShortestPaths()` and `reconstructPath()` on a tiny digraph |
| [`02-dijkstra-oracle.mjs`](02-dijkstra-oracle.mjs) | Validating BMSSP against the exported reference `dijkstra` oracle |
| [`03-constant-degree.mjs`](03-constant-degree.mjs) | The opt-in, distance-preserving `constantDegreeTransform` |
| [`04-larger-graph.mjs`](04-larger-graph.mjs) | Building a larger grid graph programmatically and timing a run |
| [`05-flexible-inputs.mjs`](05-flexible-inputs.mjs) | The four accepted input shapes (edge array / adjacency `Map` / object / `Graph` builder) and isolated vertices |
| [`06-multi-source.mjs`](06-multi-source.mjs) | `calculateShortestPathsFrom()` — nearest-of-many, custom initial distances, and bounded runs |
| [`run-all.mjs`](run-all.mjs) | Runs every example above in order |

## Running in a browser

From the repository root, serve the checkout over HTTP with `python -m http.server 8000`
and open `http://localhost:8000/examples/browser.html`. The import map points the
bare `bmssp` import at the local ESM entry. The page displays a distance of `5`
and the path `0 → 1 → 2`.

To check the same module through esbuild, run the following from the repository
root. The alias resolves to the checkout so the check does not use a published
version of the package.

```bash
npx --yes esbuild examples/browser.mjs --bundle --platform=browser --format=esm \
  --alias:bmssp=./index.mjs --outfile=examples/browser-bundle.mjs \
  --metafile=examples/browser-meta.json --analyze
```

In the build analysis, `src/dijkstra.mjs` and `src/constantDegree.mjs` should
contribute no bytes to the output. Temporarily change the example's module
script from `browser.mjs` to `browser-bundle.mjs` and reload. The displayed path
and distance should match. Restore the script path and remove both generated
files after the check.

## Running without installing (Docker)

The published image bundles these examples in a pre-configured Node environment:

```bash
docker run --rm sirivasv/bmssp-js:latest          # runs run-all.mjs
docker run --rm sirivasv/bmssp-js:latest node examples/01-basic.mjs
```

Mount your own script to run it in the same environment:

```bash
docker run --rm -v "$PWD/mine.mjs:/bmssp-js/mine.mjs" sirivasv/bmssp-js:latest node mine.mjs
```

See the [repository README](../README.md) for the full API reference.
