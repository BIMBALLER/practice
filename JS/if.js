function checkAge() {
    const ageInput = document.getElementById("ageInput").value;
    const result = document.getElementById("ageResult");
    
    // Check if input is empty or not a valid number
    if (ageInput.trim() === "" || isNaN(ageInput)) {
        result.innerHTML = "❌ Please enter a valid age.";
        result.style.color = "black";
        return;
    }

    const age = Number(ageInput);

    if (age < 0) {
        result.innerHTML = "❌ Please enter a valid age.";
        result.style.color = "black";
    } 
    else if (age >= 18) {
        result.innerHTML = `✅ You are ${age} years old.<br>You are eligible to vote!`;
        result.style.color = "green";
    } 
    else if (age >= 13) {
        result.innerHTML = `🟡 You are ${age} years old.<br>You are a teenager.`;
        result.style.color = "orange";
    } 
    else {
        result.innerHTML = `🔴 You are ${age} years old.<br>You are too young to vote.`;
        result.style.color = "red";
    }
}

function calculateGrade() {
    const scoreInput = document.getElementById("scoreInput").value;
    const result = document.getElementById("gradeResult");
    
    // Check if input is empty or not a valid number
    if (scoreInput.trim() === "" || isNaN(scoreInput)) {
        result.innerHTML = "❌ Please enter a valid score between 0 and 100.";
        result.style.color = "black";
        return;
    }

    const score = Number(scoreInput);

    // Validate score range between 0 and 100
    if (score < 0 || score > 100) {
        result.innerHTML = "❌ Please enter a valid score between 0 and 100.";
        result.style.color = "black";
    } 
    else if (score >= 90) {
        result.innerHTML = `🎉 Excellent! Your grade is <strong>A</strong>`;
        result.style.color = "green";
    } 
    else if (score >= 80) {
        result.innerHTML = `👍 Good Job! Your grade is <strong>B</strong>`;
        result.style.color = "#22c55e";
    } 
    else if (score >= 70) {
        result.innerHTML = `🟡 Your grade is <strong>C</strong>`;
        result.style.color = "orange";
    } 
    else if (score >= 60) {
        result.innerHTML = `🟠 Your grade is <strong>D</strong>`;
        result.style.color = "#f59e0b";
    } 
    else {
        result.innerHTML = `❌ Your grade is <strong>F</strong>. You need to study more.`;
        result.style.color = "red";
    }
}