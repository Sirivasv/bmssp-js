import { test, expect, jest } from "@jest/globals";
import { BMSSP } from "../index.mjs";
import { MinHeap } from "../src/heap.mjs";

test("the Yen heap compares independent copies of the same route as equal", () => {
  // Duplicate routes are filtered before insertion. Observe the real queue
  // without disabling deduplication or exposing a new public comparator.
  const graph = new BMSSP([
    [0, 1, 2],
    [1, 2, 3],
  ]);
  const extract = jest.spyOn(MinHeap.prototype, "extractMin");
  try {
    const [route] = graph.kShortestPaths(0, 2, 1);
    const index = extract.mock.results.findIndex(
      (result) => result.value?.value === route,
    );
    expect(index).toBeGreaterThanOrEqual(0);
    const queue = extract.mock.contexts[index];
    expect(queue.compare(route, { path: [0, 1, 2], distance: 5 })).toBe(0);
  } finally {
    extract.mockRestore();
  }
});

test("isolated nodes, bounds and parallel edges preserve previous labels", () => {
  const g = new BMSSP(
    new Map([
      [9, []],
      [
        1,
        [
          [2, 4],
          [2, 1],
          [3, 2],
        ],
      ],
      [
        2,
        [
          [3, 1],
          [1, 0],
        ],
      ],
      [3, []],
    ]),
  );
  g.calculateShortestPaths(2);
  expect(g.kShortestPaths(1, 3, 10)).toEqual([
    { path: [1, 3], distance: 2 },
    { path: [1, 2, 3], distance: 2 },
  ]);
  expect(g.kShortestPaths(1, 9, 1)).toEqual([]);
  expect(g.kShortestPaths(9, 9, 1)).toEqual([{ path: [9], distance: 0 }]);
  expect(g.kShortestPaths(1, 3, 0)).toEqual([]);
  expect(g.reconstructPath(3)).toEqual([2, 3]);
  for (const k of [-1, 1.5, Infinity, NaN])
    expect(() => g.kShortestPaths(1, 3, k)).toThrow(RangeError);
  expect(() => g.kShortestPaths(1, 99, 2)).toThrow(/not found/);
});

test("ranked paths agree with exhaustive simple-path enumeration on seeded graphs", () => {
  let state = 222;
  const random = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
  for (let trial = 0; trial < 60; trial++) {
    const nodes = [11, 2, 17, 4, 5, 31];
    const adjacency = new Map(
      nodes.map((u) => [
        u,
        nodes
          .filter((v) => v !== u && random() < 0.48)
          .map((v) => [v, Math.floor(random() * 3)]),
      ]),
    );
    const paths = [];
    function visit(path, distance) {
      const u = path.at(-1);
      if (u === 31) {
        paths.push({ path, distance });
        return;
      }
      for (const [v, w] of adjacency.get(u))
        if (!path.includes(v)) visit([...path, v], distance + w);
    }
    visit([11], 0);
    function rank(p) {
      return [p.distance, p.path.length, ...p.path.slice().reverse()];
    }
    paths.sort((a, b) => {
      const x = rank(a),
        y = rank(b);
      const i = x.findIndex((n, j) => n !== y[j]);
      return i === -1 ? 0 : x[i] - y[i];
    });
    const g = new BMSSP(adjacency);
    const k = trial % 2 ? 5 : 100;
    expect(g.kShortestPaths(11, 31, k)).toEqual(paths.slice(0, k));
  }
});
