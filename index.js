//Q1.
// function getpath() {
//   console.log({ __dirname, __filename });
// }
// getpath();
// //Q2.
// const path = require("node:path");
// function getfilename(filepath) {
//   return path.basename(filepath);
// }
// console.log(getfilename("S:\\backend course\\weak2\\index.js"));
//Q3.
// function buildPath(obj) {
//   return obj.dir + "/" + obj.name + obj.ext;
// }

// console.log(buildPath({ dir: "/week2", name: "index.js", ext: ".js" }));
//Q4.
// const path = require("node:path");
// function getfileex(filepath) {
//   return path.extname(filepath);
// }
// console.log(getfileex("S:\\backend course\\weak2\\index.js"));
//Q5.
// const path = require("node:path");
// function parsefile(parseStr) {
//   const base = path.basename(parseStr);
//   const ext = path.extname(parseStr);
//   const name = base.replace(ext, "");
//   return{ Name: name, Ext: ext };
// }
// console.log(parsefile("S:\\backend course\\weak2\\index.js"));
//Q6.
// const path = require("node:path");
// function checkabsolute(filepath) {
//   return path.isAbsolute(filepath);
// }
// console.log(checkabsolute("S:\\backend course\\weak2\\index.js"));
// //Q7.
// const path = require("node:path");
// function pathjoin(...paths) {
//   return path.join(...paths);
// }
// console.log(pathjoin("backend course", "weak2", "index.js"));
// //Q8.
// const path = require("path");
// function resolvePath(relativePath) {
//     return path.resolve(relativePath);
// }

// console.log(resolvePath("./index.js"));
//Q9.
// const path = require("path");

// function joinPaths(p1, p2) {
//     return path.join(p1, p2);
// }
// console.log(joinPaths("/folder1", "folder2/file.txt"));

//Q10.
// const fs = require("fs");
// function deleteFile(filePath) {
//   fs.unlink(filePath, (err) => {
//     if (err) {
//       console.log("Error:", err.message);
//     } else {
//       console.log(`${filePath.split("/").pop()} is deleted.`);
//     }
//   });
// }
// deleteFile("S:\\backend course\\weak2\\data.txt");
//Q11.
// const fs = require("fs");

// function createFolderSync(folderName) {
//   fs.mkdirSync(folderName, { recursive: true });
//   return "Success";
// }

// console.log(createFolderSync("./newFolder/subFolder"));
//Q12.
// const EventEmitter = require("events");
// const emitter = new EventEmitter();

// emitter.on("start", () => {
//   console.log("Welcome to route😘");
// });

// emitter.emit("start");
//Q13.
// const EventEmitter = require("events");
// const emitter = new EventEmitter();

// emitter.on("login", (username) => {
//   console.log(`User logged in: ${username}`);
// });

// emitter.emit("login", "Eyad");
//Q14.
// const fs = require("fs");

// function readFileSyncFunc(path) {
//   const content = fs.readFileSync(path, "utf8");
//   console.log("the file content =>", content);
// }

// readFileSyncFunc("./data.txt");
//Q15.
// const fs = require("fs");

// function writeAsync(path, content) {
//   fs.writeFile(path, content, (err) => {
//     if (err) return console.log(err);
//     console.log("Done👌😉");
//   });
// }

// writeAsync("./async.txt", "Async save");
//Q16.
// const fs = require("fs");

// function dirExists(path) {
//   return fs.existsSync(path);
// }

// console.log(dirExists("./data.txt"));
//Q17.
// const os = require("os");

// function getSystemInfo() {
//   return {
//     Platform: os.platform(),
//     Arch: os.arch()
//   };
// }

// console.log(getSystemInfo());
