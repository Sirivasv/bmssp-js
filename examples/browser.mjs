/* global document */
import { BMSSP } from "bmssp";

const graph = new BMSSP([
  [0, 1, 2],
  [1, 2, 3],
  [0, 2, 9],
]);
graph.calculateShortestPaths(0);

const path = graph.reconstructPath(2).join(" → ");
document.querySelector("#result").textContent =
  `Distance: ${graph.shortestPaths.get(2)}\nPath: ${path}`;
