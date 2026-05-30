const splitBeam = (input: string) => {
  const lines: string[] = input.split(/\r?\n/);

  const idx_start = lines[0].indexOf("S");
  const beams = [ [idx_start] ];
  let splits = 0;

  // loop over subsequent lines
  for(let l = 1; l < lines.length; l++) {
    const splitters = [...lines[l].matchAll(/\^/g)].map((s) => s.index);
    if(!splitters.length) {
      continue;
    }
    const new_beams = {};
    for(let s = 0; s < splitters.length; s++) {
      const splitter = splitters[s];
      if(beams[beams.length-1].indexOf(splitter) !== -1) {
        splits++;
        new_beams[splitter-1] = 0;
        new_beams[splitter+1] = 0;
      }
    }
    if(Object.keys(new_beams).length) {
      beams.push(Object.keys(new_beams).map((b) => parseInt(b)));
    }
  }

  console.log('beams', beams);

  return splits;
}

export { splitBeam };
