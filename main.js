// Global Scope
let schoolName = "ABC Public School";
let feePerStudent = 5000;

// Function
function calculateFee() {

    // Local Scope
    let studentName = prompt("Enter Student Name:");
    let months = Number(prompt("Enter Number of Months:"));

    let totalFee = feePerStudent * months;

    console.log("School:", schoolName);
    console.log("Student:", studentName);
    console.log("Months:", months);
    console.log("Total Fee:", totalFee);

    alert(
        "School: " + schoolName +
        "\nStudent: " + studentName +
        "\nMonths: " + months +
        "\nTotal Fee: Rs. " + totalFee
    );
}

// Function Call
calculateFee();

// Global variable can be accessed here
console.log("School Name:", schoolName);

// Local variables cannot be accessed outside the function
// console.log(studentName); // Error
// console.log(totalFee);    // Error