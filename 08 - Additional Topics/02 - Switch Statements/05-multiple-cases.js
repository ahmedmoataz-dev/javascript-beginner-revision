// بنستخدم أكتر من case لنفس النتيجة

let day = 6;

switch (day) {
  case 1:
  case 2:
  case 3:
  case 4:
  case 5:
    console.log("يوم دراسة");
    break;
  case 6:
  case 7:
    console.log("عطلة");
    break;
  default:
    console.log("رقم يوم غير صحيح");
}
