const fileSystem = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const directoryPath = path.join(__dirname, "files");

const fileNames = fileSystem.readdirSync(directoryPath)
    .filter(fileName => fileName.endsWith(".data"));

const filePath = path.join(directoryPath, fileNames[0]);
const fileContent = fileSystem.readFileSync(filePath);

const fileHash = crypto.createHash("sha3-256")
    .update(fileContent)
    .digest("hex");

console.log(fileHash);
console.log(fileHash.length);
