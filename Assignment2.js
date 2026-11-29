// //Q1
// const path = require("node:path");
// function get() {
//   console.log(`file : ${__filename} `);
//   console.log(`dir : ${__dirname}`);
// }
// get();

// //Q2
// const path = require("node:path");
// function take() {
//   console.log(path.basename(__filename));
// }
// take();

//Q3
// function format() {
//   const path = require("node:path");
//   const pathformat = path.format({ dir: "/folder", name: "app", ext: ".js" });
//   console.log({ pathformat });
// }
// format();

// Q4
function ext(filePath) {
  const path = require("node:path");
  return path.extname(filePath);
}
console.log(ext("/docs/readme.md"));

//Q5;
function parses(filepath) {
  const path = require("node:path");
  const { name, ext } = path.parse(filepath);
  return { Name: name, Ext: ext };
}
console.log(parses("/home/app/main.js"));

// //Q6
// function absolute() {
//   const path = require("node:path");
//   const abs = "/home/user/file.txt";
//   console.log(path.isAbsolute(abs));
// }
// absolute();

//Q7
// function join() {
//   const path = require("node:path");
//   console.log(path.join("src", "components", "App.js"));
// }
// join();

// //Q8
// function res(pathRel) {
//   const path = require("node:path");
//   console.log(path.resolve(pathRel));
// }
// res("./index.js");

// //Q9
// function folder() {
//   const path = require("node:path");
//   const f1 = "/folder1";
//   const f2 = "folder2/file.txt";
//   console.log(path.join(f1, f2));
// }
// folder();

////Q10
// const fs = require("node:fs");
// const path = require("node:path");

// const fileDel = path.resolve("Assignment_2/file.txt");
// fs.unlink(fileDel, (err) => {
//   if (err) {
//     console.log(err);
//   }
// });

//Q11
// const fs = require("node:fs");
// const path = require("node:path");
// const folderPath = path.resolve("Assignment_2/folder1");
// fs.mkdir(folderPath, (err) => {
//   if (err) {
//     console.log(err);
//   }
// });

////Q12
// const { EventEmitter } = require("node:events");
// const EventCustom = new EventEmitter();
// EventCustom.on("start", () => {
//   console.log("Hello world");
// });
// EventCustom.emit("start");

////Q13
// const { EventEmitter } = require("node:events");
// const event = new EventEmitter();
// event.on("Login", (Username) => {
//   console.log(`user loogged in : ${Username}`);
// });
// event.emit("Login", "mohamed");

// //Q14
// function readFile(filePath) {
//   const fs = require("node:fs");
//   const content = fs.readFileSync(filePath, "utf-8");
//   console.log(`the file content => '${content}'`);
// }
// readFile("./notes.txt");

////Q15
// const fs = require("node:fs");
// const path = require("node:path");
// const writeFilePath = path.resolve("Assignment_2/async.txt");
// fs.writeFile(writeFilePath, "Async save", (err) => {
//   if (err) {
//     console.log(err);
//   }
// });

////Q16
// const fs = require("node:fs");
// const path = require("node:path");

// const extfile = path.resolve("Assignment_2/file.txt");
// const result = fs.existsSync(extfile, () => {});
// console.log(result);

////Q17
// const os = require("os");

// function getSystemInfo() {
//   return { Platform: os.platform(), Arch: os.arch() };
// }

// console.log(getSystemInfo());
