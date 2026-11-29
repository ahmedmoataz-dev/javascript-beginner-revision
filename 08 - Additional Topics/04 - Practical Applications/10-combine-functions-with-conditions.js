// بنجمع بين Functions والشروط

function checkGrade(score) {
  if (score >= 50) {
    return "ناجح";
  } else {
    return "راسب";
  }
}

function printStudentResult(name, score) {
  let result = checkGrade(score);// ناجح
  console.log(name + ": " + result);//Ahmed: ناجح
}

printStudentResult("Ahmed", 80);
printStudentResult("Sara", 40);

