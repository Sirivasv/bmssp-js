type Edge = [from: number, to: number, weight: number];
type Neighbor = [to: number, weight: number];
type AdjacencyList = Iterable<Readonly<Neighbor>> | null | undefined;
type GraphInput =
  | ReadonlyArray<Readonly<Edge>>
  | ReadonlyMap<number, AdjacencyList>
  | Readonly<Record<string, AdjacencyList>>
  | Graph;
type Sources =
  | ReadonlyArray<number>
  | ReadonlyArray<readonly [node: number, distance: number]>
  | ReadonlyMap<number, number>
  | Readonly<Record<string, number>>;

type MultiSourceResult = { bound: number; vertices: Set<number> };

type BoundKey = [distance: number, hops: number, node: number];
type Bound = number | Readonly<BoundKey>;

export class BMSSP {
  constructor(inputGraph: GraphInput);

  shortestPaths: Map<number, number>;
  nodeIDs: Set<number>;
  hops: Map<number, number>;
  preds: Map<number, number>;

  kShortestPaths(source: number, target: number, k: number): Array<{ path: number[]; distance: number }>;
  distancesBySource(sources?: Iterable<number>): Map<number, Map<number, number>>;
  calculateShortestPaths(source: number): void;
  calculateShortestPathsFrom(sources: Sources, options: { bound?: number; returnResult: true }): MultiSourceResult;
  calculateShortestPathsFrom(sources: Sources, options?: { bound?: number; returnResult?: false }): void;
  calculateShortestPathsFrom(sources: Sources, options: { bound?: number; returnResult?: boolean }): MultiSourceResult | undefined;
  bmssp(level: number, bound: number, sources: ReadonlySet<number>): {
    bound: number;
    boundKey: BoundKey;
    vertices: Set<number>;
  };
  bmssp(level: number, bound: Readonly<BoundKey>, sources: ReadonlySet<number>): {
    bound: BoundKey;
    boundKey: BoundKey;
    vertices: Set<number>;
  };
  bmssp(level: number, bound: Bound, sources: ReadonlySet<number>): {
    bound: number | BoundKey;
    boundKey: BoundKey;
    vertices: Set<number>;
  };
  reconstructPath(target: number): number[];
  getEdges(nodeId: number): Neighbor[];
}

export class Graph {
  constructor();
  addVertex(id: number): this;
  addEdge(from: number, to: number, weight: number): this;
  hasVertex(id: number): boolean;
  get vertexCount(): number;
  get edgeCount(): number;
  toNormalized(): { edges: Edge[]; vertices: number[] };
}

export function dijkstra(
  graph: ReadonlyArray<Readonly<Edge>>,
  nodeIDs: ReadonlySet<number>,
  source: number,
): Map<number, number>;

export function constantDegreeTransform(graph: ReadonlyArray<Readonly<Edge>>): {
  edges: Edge[];
  copiesOf: Map<number, number[]>;
  originalOf: Map<number, number>;
  sourceCopy(original: number): number;
  collapse(transformedDistances: ReadonlyMap<number, number>): Map<number, number>;
};
