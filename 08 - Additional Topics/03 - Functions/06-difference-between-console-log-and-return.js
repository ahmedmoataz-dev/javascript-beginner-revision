// الفرق بين console.log() و return
// console.log() بتطبع النتيجة على الشاشة
// return بترجع القيمة ونقدر نخزنها أو نستخدمها

function addWithPrint(a, b) {
  console.log(a + b);
}

function addWithReturn(a, b) {
  return a + b;
}

// هنا بنطبع النتيجة مباشرة
addWithPrint(2, 3);

// هنا بنرجع القيمة ونخزنها
let result = addWithReturn(2, 3);
console.log(result);

// نقدر نستخدم القيمة اللي رجعت
console.log(result + 10);
