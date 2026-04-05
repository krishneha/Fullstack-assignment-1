// 1. Function to load data from MongoDB when the page opens (AJAX/Fetch)
async function loadStudents() {
    try {
        const response = await fetch('http://localhost:3000/get-students');
        const data = await response.json();
        
        const tableBody = document.getElementById('tableBody');
        tableBody.innerHTML = ""; // Clear existing rows

        data.forEach(item => {
            const row = `<tr>
                            <td>${item.studentName}</td>
                            <td>${item.company}</td>
                         </tr>`;
            tableBody.innerHTML += row;
        });
    } catch (err) {
        console.error("Error fetching from MongoDB:", err);
    }
}

// 2. Function to add a new name locally (Manual Add)
async function addStudent() {
    const name = document.getElementById('studentName').value;
    const company = document.getElementById('companyName').value;

    if (name && company) {
        // 1. Prepare the data
        const studentData = {
            studentName: name,
            company: company,
            package: "N/A", // Default values
            status: "Placed"
        };

        try {
            // 2. Send it to the Express Server
            const response = await fetch('http://localhost:3000/add-student', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(studentData)
            });

            if (response.ok) {
                // 3. Only if the Database save is successful, update the table
                const tableBody = document.getElementById('tableBody');
                tableBody.innerHTML += `<tr><td>${name}</td><td>${company}</td></tr>`;
                
                // Clear inputs
                document.getElementById('studentName').value = '';
                document.getElementById('companyName').value = '';
                
                alert("Saved to MongoDB!");
            }
        } catch (err) {
            console.error("Failed to save to DB:", err);
        }
    } else {
        alert("Enter both Name and Company");
    }
}

// Automatically load database data when the page finishes loading
window.onload = loadStudents;