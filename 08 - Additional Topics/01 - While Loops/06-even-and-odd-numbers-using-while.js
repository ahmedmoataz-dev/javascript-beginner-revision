// بنعرف الأرقام الزوجي والفردي باستخدام while

let i = 1;

while (i <= 10) {
  if (i % 2 === 0) {
    console.log(i + " زوجي");
  } else {
    console.log(i + " فردي");
  }
  i++;
}
