// Initialize the starting number
let num = 1;

// Loop through 5 rows (1 to 5)
for (let row = 1; row <= 5; row++) {
    let line = ""; // Build the current row string

    // Each row has 'row' numbers
    for (let col = 1; col <= row; col++) {
        line += num; // Append the current number

        // Add a space after the number except for the last one in the row
        if (col < row) {
            line += " ";
        }

        num++; 
    }
    console.log(line);
}