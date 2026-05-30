import { type Coord, distanceBetween3dPoints } from "../utils.ts";

type Pair = {
  distance: number;
  v1: Coord;
  v2: Coord;
};

type JunctionMap = {
  [key: string]: number;
};

type CircuitMap = {
  [key: number]: string[];
};

const closestCircuits = (junctions: Coord[]) => {
  const distances = [];
  const map: Record<string, number> = {};
  for (let i = 0; i < junctions.length; i++) {
    const v1 = junctions[i];
    for (let j = 0; j < junctions.length; j++) {
      const v2 = junctions[j];

      const key = [
        [v1.x, v2.x].toSorted().join("-"),
        [v1.y, v2.y].toSorted().join("-"),
        [v1.z, v2.z].toSorted().join("-"),
      ].join("|");

      if (i === j || key in map) {
        continue;
      }

      const distance = distanceBetween3dPoints(v1, v2);
      distances.push({
        distance,
        v1,
        v2,
      });
      map[key] = 0;
    }
  }

  return distances.toSorted((a, b) => a.distance - b.distance);
};

const connect = (closest: Pair[], limit: number) => {
  const junction_map: JunctionMap = {};
  const circuit_map: CircuitMap = {};
  let max_circuit_id = 0;

  let count_new = 0;

  const max_loop = Math.min(closest.length, limit);
  for (let i = 0; i < max_loop; i++) {
    const string_key_1 = `${closest[i].v1.x}-${closest[i].v1.y}-${closest[i].v1.z}`;
    const string_key_2 = `${closest[i].v2.x}-${closest[i].v2.y}-${closest[i].v2.z}`;

    const v1_circuit = junction_map[string_key_1];
    const v2_circuit = junction_map[string_key_2];

    // first iteration or if v1 and v2 are not in either circuit, create new circit
    if (
      i === 0 ||
      (typeof v1_circuit === "undefined" && typeof v2_circuit === "undefined")
    ) {
      max_circuit_id++;
      junction_map[string_key_1] = max_circuit_id;
      junction_map[string_key_2] = max_circuit_id;
      count_new++;
      continue;
    }

    // if the coords are already in the circuit, no nothing
    if (v1_circuit === v2_circuit) {
      continue;
    }

    // if v1 and 2 are _both_ in different circuits, merge into 1 big circuit and drop the old ones
    if (v1_circuit && v2_circuit) {
      // set everything in each circuit to the new max
      max_circuit_id++;
      for (let j in junction_map) {
        if (junction_map[j] === v1_circuit) {
          junction_map[j] = max_circuit_id;
        }
        if (junction_map[j] === v2_circuit) {
          junction_map[j] = max_circuit_id;
        }
      }
      continue;
    }

    // if v1 or v2 are in a circuit, but not the other one, connect to that circuit
    if (typeof v2_circuit === "undefined") {
      junction_map[string_key_2] = junction_map[string_key_1];
      continue;
    } else if (typeof v1_circuit === "undefined") {
      junction_map[string_key_1] = junction_map[string_key_2];
      continue;
    }
    console.error("HERE BE DRAGONS!");
  }

  for (let j in junction_map) {
    const circuit_id = junction_map[j];
    if (circuit_id in circuit_map) {
      circuit_map[circuit_id].push(j);
    } else {
      circuit_map[circuit_id] = [j];
    }
  }

  const new_circuits = Object.keys(circuit_map).map(
    (key: string) => circuit_map[parseInt(key)]
  );

  return new_circuits;
};

export const part1 = (input: string, limit: number, size: number) => {
  const lines: string[] = input.split(/\r?\n/);

  const junctions: Coord[] = lines.map((line) => {
    const a = line.split(",");
    return {
      x: parseInt(a[0]),
      y: parseInt(a[1]),
      z: parseInt(a[2]),
    };
  });

  const closest: Pair[] = closestCircuits(junctions);

  const circuits = connect(closest, limit);

  // sort array of circuits and get biggest 3
  const sorted = circuits.toSorted((a, b) => b.length - a.length);
  const biggest = sorted.slice(0, size);

  // return prodct of [size] biggest circuit sizes
  return biggest.reduce((product, circuits) => {
    return product * circuits.length;
  }, 1);
};

export const part2 = (input: string, limit: number) => {
  const lines: string[] = input.split(/\r?\n/);
  return 0;
}