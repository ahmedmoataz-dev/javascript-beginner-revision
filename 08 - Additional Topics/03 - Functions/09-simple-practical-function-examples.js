// أمثلة عملية بسيطة على Functions

// مثال 1: الترحيب بطالب
function greetStudent(name) {
  console.log("أهلا يا " + name);
}

greetStudent("Omar");
greetStudent("Salma");

console.log("-----");

// مثال 2: جمع رقمين
function addNumbers(a, b) {
  return a + b;
}

console.log(addNumbers(5, 3));

console.log("-----");

// مثال 3: معرفة أكبر رقم من رقمين
function getLargest(a, b) {
  if (a > b) {
    return a;
  } else {
    return b;
  }
}

console.log(getLargest(10, 7));

console.log("-----");

// مثال 4: معرفة الرقم زوجي ولا فردي
function checkEvenOrOdd(number) {
  if (number % 2 === 0) {
    return "زوجي";
  } else {
    return "فردي";
  }
}

console.log(checkEvenOrOdd(8));
console.log(checkEvenOrOdd(5));

console.log("-----");

// مثال 5: حساب مساحة المستطيل
function calculateRectangleArea(length, width) {
  return length * width;
}

console.log(calculateRectangleArea(5, 4));

console.log("-----");

// مثال 6: حساب متوسط الأرقام
function calculateAverage(num1, num2, num3) {
  let sum = num1 + num2 + num3;
  return sum / 3;
}

console.log(calculateAverage(10, 20, 30));
