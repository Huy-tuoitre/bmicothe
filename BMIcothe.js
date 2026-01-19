function BMI(){
let a = Number(document.getElementById("a").value);
let b = Number(document.getElementById("b").value);

let BMI = 0

BMI = a / (b ** 2)
if (BMI < 18.5) {
    alert('Underweight')
} else if (18.5 <= BMI && BMI < 25.0) {
    alert('Nomal');
} else if (25.0 <= BMI && BMI <= 30.0) {
    alert('Overwight');
} else {
    alert('Obese')
}
}