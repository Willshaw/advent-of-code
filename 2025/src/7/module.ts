type Beams = {
  [key: number]: number;
};

const splitBeam = (input: string) => {
  const lines: string[] = input.split(/\r?\n/);

  const idx_start = lines[0].indexOf("S");
  const beams: Beams = {};
  beams[idx_start] = 0;
  let splits = 0;

  // loop over subsequent lines
  for (let l = 1; l < lines.length; l++) {
    const splitters = [...lines[l].matchAll(/\^/g)].map((s) => s.index);
    if (!splitters.length) {
      continue;
    }

    for (let s = 0; s < splitters.length; s++) {
      const idx_splitter = splitters[s];
      if (idx_splitter in beams) {
        splits++;
        delete beams[idx_splitter];
        beams[idx_splitter - 1] = 0;
        beams[idx_splitter + 1] = 0;
      }
    }
  }

  return splits;
};

type Exit = {
  idx: number;
  count: number;
};

type Exits = {
  [key: number]: Exit;
};

const splitBeam2 = (input: string) => {
  const lines: string[] = input
    .split(/\r?\n/)
    .filter((l) => l.match(/.*[S\^].*/));

  const idx_s = lines[0].indexOf("S");
  const root: Exit = {
    idx: idx_s,
    count: 1,
  };
  let exits: Exits = {};
  exits[idx_s] = root;

  for (let l = 1; l < lines.length; l++) {
    const splitters = [...lines[l].matchAll(/\^/g)].map((s) => s.index);

    const newExits: Exits = {};

    const matchingSplitters = splitters.filter((s) => s in exits);

    for (let e in exits) {
      if (matchingSplitters.indexOf(parseInt(e)) === -1) {
        newExits[e] = exits[e];
      }
    }

    matchingSplitters.forEach((s) => {
      const idx_l = s - 1;
      const idx_r = s + 1;

      if (idx_l in newExits) {
        newExits[idx_l].count += exits[s].count;
      } else {
        newExits[idx_l] = {
          idx: idx_l,
          count: exits[s].count,
        };
      }

      if (idx_r in newExits) {
        newExits[idx_r].count += exits[s].count;
      } else {
        newExits[idx_r] = {
          idx: idx_r,
          count: exits[s].count,
        };
      }
    });

    exits = newExits;
  }

  return Object.keys(exits).reduce((sum, e) => {
    const exit = exits[parseInt(e)];
    return sum + exit.count;
  }, 0);
};

export { splitBeam, splitBeam2 };
