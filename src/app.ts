import { parseArgs } from "../lib/helpers";
import { filterByAnimal, countElements } from "./services";
import data from "../db/data";

const args = parseArgs(process.argv.slice(2));
let result;
if (args.count) result = countElements(data);
else result = filterByAnimal(data, args.filter);
console.log(JSON.stringify(result, null, 2));
