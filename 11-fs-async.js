const { readFile, writeFile } = require("fs");

console.log("start");
readFile("./content/first.txt", "utf8", (err, result) => {
  if (err) {
    return;
  } else {
    const first = result;
    readFile("./content/second.txt", "utf-8", (err, result) => {
      if (err) {
        return;
      } else {
        const second = result;
        writeFile(
          "./content/result-async.txt",
          "suck these nuts nigger ",
          (err, result) => {
            if (err) {
              return;
            } else {
              console.log("done with this task");
            }
          }
        );
      }
    });
  }
});
console.log("starting next task");
