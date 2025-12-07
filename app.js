const numInput = prompt("Enter a number:");
let num = parseFloat(numInput);
let series = "";

for (; num > 0; num -= 0.5) {
    series += num.toFixed(1);
    if ((num - 0.5) > 0) {
        series += ", ";
    }
}

console.log(series);
