
const fileSystem = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

const directoryPath = path.join(__dirname, "files");

const fileNames = fileSystem.readdirSync(directoryPath)
    .filter(fileName => fileName.endsWith(".data"));

const fileHashes = fileNames.map(fileName => {
    const filePath = path.join(directoryPath, fileName);
    const fileContent = fileSystem.readFileSync(filePath);

    return crypto.createHash("sha3-256")
        .update(fileContent)
        .digest("hex");
});

console.log(fileHashes);
console.log(`Total hashes: ${fileHashes.length}`);
