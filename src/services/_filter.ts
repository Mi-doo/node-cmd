import { Data } from "../../types/data";

export default function filterByAnimal(data: Data[], filter: string) {
  if (filter.length === 0) {
    return {
      error: "The filter cannot be empty",
    };
  }
  const pattern = filter.toLowerCase();
  const result = [];
  for (const d of data) {
    const newData: Data = { name: d.name, people: [] };
    for (const person of d.people || []) {
      const animals = (person.animals || []).filter((a) =>
        a.name.toLowerCase().includes(pattern),
      );
      if (animals.length > 0) {
        newData.people.push({
          name: person.name,
          animals: animals.map((a) => ({ name: a.name })),
        });
      }
    }
    if (newData.people.length > 0) result.push(newData);
  }
  if (result.length === 0) {
    return {
      msg: "Could not find any data for the selected filter",
      result,
    };
  }
  return result;
}
