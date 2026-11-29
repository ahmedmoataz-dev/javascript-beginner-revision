// بنعمل Function تعرف الرقم زوجي ولا فردي

function checkEvenOrOdd(number) {
  if (number % 2 === 0) {
    return "زوجي";
  } else {
    return "فردي";
  }
}

console.log(checkEvenOrOdd(10));
console.log(checkEvenOrOdd(7));
