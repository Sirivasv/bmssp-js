import { test } from "@jest/globals";
import assert from "node:assert/strict";
import { BMSSP, dijkstra } from "../index.mjs";
import { sparseRandom } from "../benchmarks/generators.mjs";
import { edgesOf } from "./helpers.mjs";

test("all rows match Dijkstra on seeded directed graphs", () => {
  for (const seed of [223, 224, 225, 226]) {
    const g = new BMSSP(sparseRandom(30, 3, seed));
    const rows = g.distancesBySource();
    assert.deepEqual([...rows.keys()], [...g.nodeIDs]);
    for (const [id, distances] of rows) {
      assert.deepEqual(distances, dijkstra(edgesOf(g), g.nodeIDs, id));
    }
  }
});

test("ordered snapshots survive subsequent runs and validation failures", () => {
  const g = new BMSSP([
    [0, 1, 2],
    [1, 2, 3],
  ]);
  const rows = g.distancesBySource([1, 0, 1]);
  assert.deepEqual([...rows.keys()], [1, 0]);
  assert.equal(rows.get(1).get(0), Infinity);
  assert.equal(rows.get(1).get(2), 3);
  assert.throws(() => g.distancesBySource([1, 99]), /not found/);
  assert.throws(() => g.distancesBySource(null), TypeError);
  assert.equal(g.distancesBySource([]).size, 0);
  assert.equal(g.shortestPaths.get(2), 5);
  g.calculateShortestPaths(2);
  assert.equal(rows.get(0).get(2), 5);
});
