
var cheekCite = prompt("Cleaner Cites Of Pakistan")
var cleanerCites = ['islamabad', 'bahawalpur', 'faisalabad', 'quetta', 'karachi'];
var notFound = true;

for (i = 0; i <= cleanerCites.length; i++) {
    if (cheekCite.toLowerCase() == cleanerCites[i]) {

         notFound = false;
        console.log(cheekCite + ' is included in cleanest city of Pakistan and ranked at number '
        + cleanerCites.indexOf(cheekCite.toLowerCase()))
        break;
    }
}

if (notFound) {
    console.log( cheekCite + " is not included cleanest city of Pakistan and ranked at number " 
        + cleanerCites.indexOf(cheekCite.toLowerCase()))
} 


var firstNames = [
  "Hashmi",
  "Memon",
  "Khan",
  "Alam",
  "Al-Farsi",
  "Mirza",
  "Hussain",
  "Qureshi",
  "Hashmi",
  "Abbasi",
];

var lastNames = [
  "Ayan",
  "Mudassir",
  "Arham",
  "Abeel",
  "Yusuf",
  "Khalid",
  "Ibrahim",
  "Farhan",
  "Nabil",
  "Rashid",
];



for (var i = 0; i < firstNames.length; i++) {
  for (var j = 0; j < lastNames.length; j++) {
    console.log(firstNames[i] + " " + lastNames[j]);
  }
}