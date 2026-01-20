
function getMark(subjectNumber) {
    let mark;
    while (true) {
        mark = parseFloat(prompt("Enter mark for Subject " + subjectNumber + " (out of 100):"));
        
        // Check if the input is a number and between 0 and 100
        if (!isNaN(mark) && mark >= 0 && mark <= 100) {
            return mark;
        } else {
            alert("Invalid input! Please enter a number between 0 and 100.");
        }
    }
}


function gradeCalculator() {
    let continueApp = true;

    while (continueApp) {
        // Takes user input (marks for five subjects)
        let mark1 = getMark(1);
        let mark2 = getMark(2);
        let mark3 = getMark(3);
        let mark4 = getMark(4);
        let mark5 = getMark(5);

        // Calculates the total marks
        let totalMark = mark1 + mark2 + mark3 + mark4 + mark5;

        //Computes the average marks
        let averageMark = totalMark / 5;

        // Assigns a grade based on the average score
        let studentGrade;

        if (averageMark >= 90) {
            studentGrade = "A+";
        } else if (averageMark >= 80 && averageMark <= 89) {
            studentGrade = "A";
        } else if (averageMark >= 70 && averageMark <= 79) {
            studentGrade = "B";
        } else if (averageMark >= 60 && averageMark <= 69) {
            studentGrade = "C";
        } else if (averageMark >= 50 && averageMark <= 59) {
            studentGrade = "D";
        } else if  (averageMark < 50) {
            studentGrade = "F";
        } else {
            alert.alert('Invalid Average Mark');
        }

        // Displays the results to the user
        alert(
            "Total Marks: " + totalMark +
            "\nAverage Marks: " + averageMark +
            "\nGrade: " + studentGrade
        );

        // Ask if the user wants to continue
        continueApp = confirm("Do you want to enter marks for another student?");
    };

    alert("App exited. Thank you!");

}

gradeCalculator();