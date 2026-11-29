// درس default في switch
// default بتشتغل لما مفيش أي case مطابقة

let grade = "X";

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
  default:
    console.log("درجة غير معروفة");
}
