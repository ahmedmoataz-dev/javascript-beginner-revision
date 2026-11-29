// أمثلة عملية على switch

// مثال 1: أيام الأسبوع
let day = 3;

switch (day) {
  case 1:
    console.log("السبت");
    break;
  case 2:
    console.log("الأحد");
    break;
  case 3:
    console.log("الاثنين");
    break;
  case 4:
    console.log("الثلاثاء");
    break;
  case 5:
    console.log("الأربعاء");
    break;
  case 6:
    console.log("الخميس");
    break;
  case 7:
    console.log("الجمعة");
    break;
  default:
    console.log("رقم يوم غير صحيح");
}

console.log("-----");

// مثال 2: آلة حاسبة بسيطة
let num1 = 10;
let num2 = 5;
let operator = "+";

switch (operator) {
  case "+":
    console.log(num1 + num2);
    break;
  case "-":
    console.log(num1 - num2);
    break;
  case "*":
    console.log(num1 * num2);
    break;
  case "/":
    console.log(num1 / num2);
    break;
  default:
    console.log("عملية غير معروفة");
}

console.log("-----");

// مثال 3: تصنيف الدرجة
let grade = "B";

switch (grade) {
  case "A":
    console.log("ممتاز");
    break;
  case "B":
    console.log("جيد جدا");
    break;
  case "C":
    console.log("جيد");
    break;
  case "D":
    console.log("مقبول");
    break;
  default:
    console.log("راسب");
}

console.log("-----");

// مثال 4: اختيار من قائمة
let choice = 2;

switch (choice) {
  case 1:
    console.log("فتحت صفحة البداية");
    break;
  case 2:
    console.log("فتحت صفحة الدروس");
    break;
  case 3:
    console.log("فتحت صفحة الإعدادات");
    break;
  default:
    console.log("اختيار غير صحيح");
}
