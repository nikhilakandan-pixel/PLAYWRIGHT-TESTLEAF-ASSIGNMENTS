/*Assignment Details:
Declare variables using `let` for different data types in JavaScript, and verify their types using `typeof`, 
including an uninitialized variable.
Assignment Requirements:
userName // String 
organization // String 
contactNumber // Number 
knowsAutomation // Boolean 
usesPlaywright // Undefined (not assigned)
Hints to Solve:
Focus on initializing variables with different values, including a string, number, boolean, and leave one 
variable undefined to practice with `typeof`. */

// declaring of varibales

let userName ="Nikhila";
let organization="EQUINITI";
let contactNumber=768994568;
let knowsAutomation=true;
let usesPlaywright;

// printing the values and their data types

console.log('\n'+"Username:"+" "+userName+"  "+"datatype :"+ typeof(userName)+'\n');
console.log("Organization:"+" "+organization+"  "+"datatype :"+" "+typeof(organization)+'\n');
console.log("Contact Number:"+" "+contactNumber+"  "+"datatype :"+" "+typeof(contactNumber)+'\n');
console.log("Knows Automation:"+" "+knowsAutomation+"  "+"datatype :"+" "+typeof(knowsAutomation)+'\n');
console.log("Uses Playwright"+" "+usesPlaywright+"  "+"datatype :"+" "+typeof(usesPlaywright)+'\n');
