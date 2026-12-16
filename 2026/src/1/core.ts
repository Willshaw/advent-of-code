import type { PartsCount } from "./interfaces.ts";

const getSumOfCommonParts = (count: number, parts: string[]) => {

  const counts: PartsCount = {};

  // count parts
  for(let x = 0; x < parts.length; x++) {
    const part_no = parts[x];
    if(!Object.hasOwn(counts,part_no)) {
      counts[part_no] = 0;
    }
    counts[part_no]++;
  }

  // turn parts into key/value pair array, then sort
  const parts_list = Array.from(Object.keys(counts), (part_id: string) => {
    return {
      id: part_id,
      count: counts[part_id],
    }
  }).sort((a, b) => b.count - a.count);

  let top_x = [];
  if(count < 0) {
    top_x = parts_list.slice(count);
  } else {
    top_x = parts_list.slice(0, count);
  }

  return top_x.reduce((total, part) => {
    return total * parseInt(part.id);
  }, 1);
}

export { getSumOfCommonParts };
