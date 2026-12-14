
let [, , s = '', ...a] = process.argv, n = s.length, i = 0, t; while (t = s.slice(i, i + n), !a.every(x => x.includes(t))) ++i + n > s.length && (i = 0, n--); console.log(t)
