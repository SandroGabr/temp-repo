const path = require("path");

console.log(path.sep);

const filePatgh = path.join("/content", "subfolder", "test.txt");
console.log(filePatgh);

const base = path.basename("text.txt");
console.log(base);

const absolute = path.resolve(__dirname, "content", "subfolder", "test.txt");
console.log(absolute);
