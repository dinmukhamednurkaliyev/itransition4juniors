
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

const email = process.argv[2];

if (!email) {
    throw new Error("Email is required.");
}

const normalizedEmail = email.toLowerCase();
const directoryPath = path.join(__dirname, "files");

const fileNames = fileSystem.readdirSync(directoryPath)
    .filter(fileName => fileName.endsWith(".data"));

if (fileNames.length !== 256) {
    throw new Error("Expected exactly 256 files.");
}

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

hashesWithSortingKeys.sort((firstHash, secondHash) => {
    if (firstHash.sortingKey < secondHash.sortingKey) {
        return -1;
    }

    if (firstHash.sortingKey > secondHash.sortingKey) {
        return 1;
    }

    return 0;
});

const sortedHashes = hashesWithSortingKeys.map(
    fileHash => fileHash.hash
);

const combinedHashes = sortedHashes.join("");
const combinedContent = combinedHashes + normalizedEmail;

const finalHash = crypto.createHash("sha3-256")
    .update(combinedContent)
    .digest("hex");

console.log(finalHash);
