
const fileSystem = require("node:fs");
const path = require("node:path");
const crypto = require("node:crypto");

function calculateSortingKey(hash) {
    let sortingKey = 1n;

    for (const digit of hash) {
        const decimalValue = parseInt(digit, 16);
        const digitValue = BigInt(decimalValue + 1);

        sortingKey *= digitValue;
    }

    return sortingKey;
}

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

const hashesWithSortingKeys = fileHashes.map(fileHash => {
    return {
        hash: fileHash,
        sortingKey: calculateSortingKey(fileHash)
    };
});

console.log(hashesWithSortingKeys[0]);
console.log(`Total hashes: ${hashesWithSortingKeys.length}`);
