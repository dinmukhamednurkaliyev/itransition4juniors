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

console.log(isNaturalNumber("12"));
console.log(isNaturalNumber("0"));
console.log(isNaturalNumber("-5"));
console.log(isNaturalNumber("3.14"));
console.log(isNaturalNumber("abc"));
console.log(isNaturalNumber(""));
console.log(isNaturalNumber(null));
