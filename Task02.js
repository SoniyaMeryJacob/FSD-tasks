let i = 30;
while (i > 0) {
  if (i === 10) {
    break; // Stop the loop
  }
  if (i % 4 === 0) {
    i--;
    continue; // Skip numbers divisible by 4
  }
  console.log("i =", i);
  i--;
}
