const froyoFlavors = prompt(
  `Please enter some froyo flavors separated by commas.`,
  `vanilla,vanilla,vanilla,strawberry,coffee,coffee`
);

function convertCommaSeparatedString(commaSeparatedString) {
  const string = commaSeparatedString.split(",");
  return string;
}

const arrayFlavors = convertCommaSeparatedString(froyoFlavors);
console.log(arrayFlavors);

function convertArrayToObj(array) {
  let flavorObj = {};
  for (let i = 0; i < array.length; i++) {
    if ([array[i]] in flavorObj) {
      flavorObj[array[i]] = flavorObj[array[i]] + 1;
    } else {
      flavorObj[array[i]] = 1;
    }
  }
  return flavorObj;
}

console.log(convertArrayToObj(arrayFlavors));
