// import fs from "fs";
import fs from "fs/promises";

/* //Readfile - callBack : Async version
fs.readFile("./test.txt", "utf8", (error, data) => {
  if (error) throw error;
  console.log(data);
});

const data = fs.readFileSync("./test.txt", "utf8");
console.log(`Second one ${data}`); */

/* fs.readFile("test.tex", "utf8")
  .then((data) => console.log(data))
  .catch((err) => console.log(err)); */

const readFile = async () => {
  try {
    const data = await fs.readFile("./test.txt", "utf8");
    console.log(`Sharpp::  ${data}`);
  } catch (error) {
    console.log(error);
  }
};

const writeToFile = async () => {
  try {
    await fs.writeFile(
      "./test.txt",
      "This is me writing to this file...",
      () => {
        console.log("Writing to file...");
      },
    );
  } catch (error) {
    console.log(error);
  }
};

const addToFile = async () => {
  try {
    await fs.appendFile(
      "./test.txt",
      "\n another This is me writing to the next line of this file...",
      () => {
        console.log("Appending to file...");
      },
    );
  } catch (error) {
    console.log(error);
  }
};

writeToFile();
addToFile();
readFile();
