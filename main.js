// // const path = require("path");
// const { log } = require("node:console");
const path = require("node:path");
// // console.log(path);
// // console.log(path.delimiter);
// // console.log(path.sep);

// const filepath = `S:\backend course\weak2`;
// // console.log(filepath.split(path.delimiter));
// // console.log(path.posix);
// // console.log(path.win32);
// console.log(__dirname);
// console.log(__filename);

// console.log(`./data.txt`);

// console.log(path.isAbsolute(`S:\backend course\weak2`));
// console.log(path.isAbsolute(`./weak2`));
// console.log(__dirname + "/images");
// console.log(path.join(__dirname,'./images'));
// console.log(path.join(__dirname,'.//////////////////images'));
// console.log(__dirname);
console.log(path.resolve("folder", "//folder2"));
console.log(path.basename(__dirname));
