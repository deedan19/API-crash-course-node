import path from "path";
import url from "url";

let filePath = "./dir1/dir2/test.txt";

const baseName = path.basename(filePath);
console.log(baseName);

const dirName = path.dirname(filePath);
console.log(dirName);

const extName = path.extname(filePath);
console.log(extName);

console.log(path.parse(filePath));

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath2 = path.join(__dirname, "dir1", "dire2", "test.txt");
console.log(filePath2);

const filePath3 = path.join(__dirname, "dir1", "dire2", "test.txt");
console.log(filePath3);
