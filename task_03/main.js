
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
    const requestUrl = new URL(request.url, "http://localhost");

    const x = requestUrl.searchParams.get("x");
    const y = requestUrl.searchParams.get("y");

    response.setHeader("Content-Type", "text/plain");

    if (!isNaturalNumber(x) || !isNaturalNumber(y)) {
        return response.end("NaN");
    }

    const firstNumber = BigInt(x);
    const secondNumber = BigInt(y);

    const result = calculateLeastCommonMultiple(
        firstNumber,
        secondNumber
    );

    response.end(result.toString());
});

const port = 3000;

server.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
