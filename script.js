let num1 = Number(prompt("შეიყვანე რიცხვი (დავალება 1):"));

for (let i = 0; i <= num1; i++) {
    console.log(i);
}



let sum = 0;

for (let i = 1; i <= 10; i++) {
    sum += i;
}

console.log("1-დან 10-მდე ჯამი არის:", sum);


let num2 = Number(prompt("შეიყვანე რიცხვი (დავალება 3):"));
let count = 0;

while (num2 > 0) {
    num2--;
    count++;
}

console.log("1 რამდენჯერ გამოვაკელით:", count);


for (let i = 1; i <= 50; i++) {
    if (i % 5 === 0) {
        console.log(i);
    }
}

let number = 1;

while (number <= 100) {
    if (number === 37) {
        break;
    }

    console.log(number);
    number++;
}

let num3 = Number(prompt("შეიყვანე რიცხვი (დავალება 6):"));

for (let i = 0; i < 1; i++) { 
    if (num3 > 0) {
        console.log("რიცხვი არის დადებითი");
    } else if (num3 < 0) {
        console.log("რიცხვი არის უარყოფითი");
    } else {
        console.log("რიცხვი არის ნული");
    }
}