const http = require("node:http");

function calculateGreatestCommonDivisor(firstNumber, secondNumber) {
    while (secondNumber !== 0n) {
        const remainder = firstNumber % secondNumber;

        firstNumber = secondNumber;
        secondNumber = remainder;
    }

    return firstNumber;
}

function calculateLeastCommonMultiple(firstNumber, secondNumber) {
    const greatestCommonDivisor = calculateGreatestCommonDivisor(
        firstNumber,
        secondNumber
    );

    return (firstNumber / greatestCommonDivisor) * secondNumber;
}

function isNaturalNumber(value) {
    return /^[0-9]+$/.test(value) && BigInt(value) > 0n;
}

const server = http.createServer((request, response) => {
    response.end("Hello, World!");
});

const port = 3000;

server.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
