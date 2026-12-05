// Palindrome or not

const str = "1331";
let reversed = "";
 
for (let i = str.length - 1; i >= 0; i--) {
    reversed = reversed + str[i];
}
 
if (str === reversed) {
    console.log("Palindrome");
} else {
    console.log("Not a Palindrome");
}