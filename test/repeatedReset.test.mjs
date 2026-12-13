import { expect, jest, test } from "@jest/globals";
import { BMSSP } from "../index.mjs";

const edges = [
  [30, -4, 2],
  [-4, 9, 1],
  [8, 1, 0],
  [7, 6, 1],
  [2, 3, 2],
];

test("a repeated query does not rewrite unreachable Infinity entries", () => {
  const graph = new BMSSP(edges);
  graph.calculateShortestPaths(8);
  const writes = jest.spyOn(graph.shortestPaths, "set");
  graph.calculateShortestPaths(30);
  expect(writes).not.toHaveBeenCalledWith(7, Infinity);
  expect(graph.shortestPaths.get(8)).toBe(Infinity);
  expect(graph.reconstructPath(9)).toEqual([30, -4, 9]);
});

test("alternating sources and bounds preserve map identity and fresh-run labels", () => {
  const graph = new BMSSP(edges);
  const { shortestPaths, hops, preds } = graph;
  for (const run of [
    (g) => g.calculateShortestPaths(30),
    (g) => g.calculateShortestPathsFrom([8, 30], { bound: 2 }),
    (g) => g.calculateShortestPaths(7),
    (g) => g.calculateShortestPathsFrom(new Map([[2, 5]])),
  ]) {
    const fresh = new BMSSP(edges);
    run(fresh);
    run(graph);
    expect(graph.shortestPaths).toBe(shortestPaths);
    expect(graph.hops).toBe(hops);
    expect(graph.preds).toBe(preds);
    for (const key of ["shortestPaths", "hops", "preds"]) {
      expect([...graph[key]]).toEqual([...fresh[key]]);
    }
    expect(graph.labels).toEqual(fresh.labels);
  }
});

test("reset handles externally seeded, missing and reordered keys before validation", () => {
  const graph = new BMSSP(edges);
  graph.shortestPaths.set(30, 42);
  graph.shortestPaths.delete(9);
  graph.shortestPaths.set(123, 4);
  expect(() => graph.calculateShortestPaths(404)).toThrow();
  for (const id of graph.nodeIDs) {
    expect(graph.shortestPaths.get(id)).toBe(Infinity);
  }
  expect(graph.shortestPaths.get(123)).toBe(4);
});
