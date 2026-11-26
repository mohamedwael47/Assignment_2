////Q18
// const fs = require("node:fs");
// const path = require("node:path");
// const readfilepath = path.resolve("./big.txt");
// const readStream = fs.createReadStream(readfilepath, {
//   highWaterMark: 1,
//   encoding: "utf-8",
// });
// readStream.on("data", (chunk) => {
//   console.log(chunk);
// });

////Q19
// const fs = require("node:fs");
// const path = require("node:path");

// const readFilePath = path.resolve("./src.txt");
// const writeFilePath = path.resolve("./dest.txt");

// const readStram = fs.createReadStream(readFilePath, { encoding: "utf-8" });
// const writeStream = fs.createWriteStream(writeFilePath);

// readStram.on("data", (chunk) => {
//   console.log(chunk);
//   writeStream.write(chunk);

// });

////Q20
// const fs = require("node:fs");
// const path = require("node:path");
// const { createGzip } = require("node:zlib");

// const zip = createGzip();

// const readStream = path.resolve("./data.txt");
// const writeStream = path.resolve("./data.txt.gz");

// const crReadStream = fs.createReadStream(readStream, { encoding: "utf-8" });
// const crWriteStream = fs.createWriteStream(writeStream);

// crReadStream.pipe(zip).pipe(crWriteStream);
