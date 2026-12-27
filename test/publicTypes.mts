import { BMSSP, Graph, constantDegreeTransform, dijkstra } from "bmssp";

const edges = [[0, 1, 2], [1, 2, 3]] as const;
const graph = new Graph().addEdge(0, 1, 2).addVertex(2);
const engine = new BMSSP(graph);
new BMSSP(edges);
new BMSSP(new Map([[0, [[1, 2]] as const]]));
new BMSSP({ 0: [[1, 2]], 2: [] });
engine.calculateShortestPaths(0);
const alternatives: Array<{ path: number[]; distance: number }> = engine.kShortestPaths(0, 2, 3);
void alternatives;
const rows: Map<number, Map<number, number>> = engine.distancesBySource([0, 1]);
engine.distancesBySource();
// @ts-expect-error sources must be numeric
engine.distancesBySource(['bad']);
const noResult: void = engine.calculateShortestPathsFrom([0, 1], { bound: 5 });
const result = engine.calculateShortestPathsFrom([0, 1], { bound: 5, returnResult: true });
const boundary: number = result.bound;
const completed: Set<number> = result.vertices;
engine.calculateShortestPathsFrom(new Map([[0, 2]]));
engine.calculateShortestPathsFrom({ 0: 2 });
engine.calculateShortestPathsFrom([[0, 1]]);

const distance: number | undefined = engine.shortestPaths.get(1);
const path: number[] = engine.reconstructPath(1);
const neighbors: [number, number][] = engine.getEdges(0);
const hops: number | undefined = engine.hops.get(1);
const predecessor: number | undefined = engine.preds.get(1);
const bound: number = engine.bmssp(0, 5, new Set([0])).bound;
const composite: [number, number, number] = engine.bmssp(0, [5, 2, 1], new Set([0])).bound;
const nodes: Set<number> = engine.bmssp(0, 5, new Set([0])).vertices;
const transformed = constantDegreeTransform(edges);
const originalDistances: Map<number, number> = transformed.collapse(
  dijkstra(transformed.edges, new Set(transformed.originalOf.keys()), transformed.sourceCopy(0)),
);
const vertices: number[] = graph.toNormalized().vertices;
const vertexCount: number = graph.vertexCount;
const edgeCount: number = graph.edgeCount;
const hasVertex: boolean = graph.hasVertex(2);

// @ts-expect-error The engine index is not part of the public API.
engine.bmsspIndex(0, [5, 2, 1], new Set([0]));
// @ts-expect-error Node IDs are numbers.
engine.calculateShortestPaths("0");
// @ts-expect-error Distances are numeric.
engine.shortestPaths.set(1, "2");
// @ts-expect-error A graph edge must supply a weight.
new BMSSP([[0, 1]]);
