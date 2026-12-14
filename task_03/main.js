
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

const email = process.argv[2] || process.env.REGISTRATION_EMAIL;

if (!email) {
    throw new Error("Email is required.");
}

const route = "/" + email.replace(/[^a-zA-Z0-9]/g, "_");

const server = http.createServer((request, response) => {
    const requestUrl = new URL(request.url, "http://localhost");

    response.setHeader("Content-Type", "text/plain");

    if (requestUrl.pathname !== route) {
        response.statusCode = 404;
        return response.end("Not Found");
    }

    if (request.method !== "GET") {
        response.statusCode = 405;
        response.setHeader("Allow", "GET");

        return response.end("Method Not Allowed");
    }

    const x = requestUrl.searchParams.get("x");
    const y = requestUrl.searchParams.get("y");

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

const port = Number(process.env.PORT || 3000);

server.listen(port, "0.0.0.0", () => {
    console.log(`Server is running on http://localhost:${port}${route}`);
});
