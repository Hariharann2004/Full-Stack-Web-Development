const fs = require("fs");

fs.writeFile("message.txt", "Hello Node this is Hariharann and iam currently practicing backend web development now", (err) => {
  if (err) throw err;
  console.log("The file has been saved!");
});

fs.readFile("message.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});