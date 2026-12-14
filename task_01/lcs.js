const strings = process.argv.slice(2);
const firstString = strings[0] ?? "";

let result = "";

search:
for (let length = firstString.length; length >= 1; length--) {
    for (let start = 0; start <= firstString.length - length; start++) {
        const end = start + length;
        const substring = firstString.slice(start, end);

        if (strings.every(str => str.includes(substring))) {
            result = substring;
            break search;
        }
    }
}

console.log(result);
