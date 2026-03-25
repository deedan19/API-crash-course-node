import { log } from "console";
import { EventEmitter } from "events";

const myEmitter = new EventEmitter();

function greetHandler(name) {
  console.log("Hello world, " + name);
}

function goodByeHandler(name) {
  console.log("Goodbye world, " + name);
}

myEmitter.on("greet", greetHandler);
myEmitter.on("goodbye", goodByeHandler);

myEmitter.emit("greet", "Dee Dan");
myEmitter.emit("goodbye", "Dee Dan");

myEmitter.on("error", (err) => {
  console.log("An error occured", err);
});

myEmitter.emit("error", new Error("Something went wrong"));
