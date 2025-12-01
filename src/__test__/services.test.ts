import data from "../../db/data";
import { filterByAnimal, countElements } from "../../src/services";

describe("Test services", () => {
  test("return error message if filter is null", () => {
    const result = filterByAnimal(data, "");
    expect(result).toStrictEqual({
      error: "The filter cannot be empty",
    });
  });
  test("return warning message if filter is not matching", () => {
    const result = filterByAnimal(data, "ksss");
    expect(result).toStrictEqual({
      msg: "Could not find any data for the selected filter",
      result: [],
    });
  });
  test("filter by chosen patter", () => {
    const result = filterByAnimal(data, "ry");
    expect(result[0].name).toBe("Uzuzozne");
    expect(result[0].people[0].name).toBe("Lillie Abbott");
    expect(result[0].people[0].animals[0].name).toBe("John Dory");
    expect(result[1].name).toBe("Satanwi");
    expect(result[1].people[0].animals[0].name).toBe("Oryx");
  });

  test("count elements", () => {
    const counted = countElements(data);
    const country = counted.find((c) => c.name.startsWith("Dillauti"));
    expect(country).toBeTruthy();
    expect(country.name).toBe("Dillauti [5]");

    const person = country.people.find((p) => p.name.startsWith("Winifred"));
    expect(person).toBeTruthy();
    expect(person.name).toBe("Winifred Graham [6]");
  });
});
