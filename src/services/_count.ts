import { Data } from "../../types/data";

export default function countElements(data: Data[]) {
  return data.map((d) => {
    const people = (d.people || []).map((p) => {
      const animals = (p.animals || []).map((a) => ({ name: a.name }));
      return { name: `${p.name} [${animals.length}]`, animals };
    });
    return { name: `${d.name} [${people.length}]`, people };
  });
}
