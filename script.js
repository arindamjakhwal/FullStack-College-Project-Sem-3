// Simple helper to update text on a page
function setText(id, text) {
  var el = document.getElementById(id);
  if (el) {
    el.textContent = text;
  }
}

// Example: calculate BMI from two input boxes
function calculateBmi() {
  var heightInput = document.getElementById("bmi-height");
  var weightInput = document.getElementById("bmi-weight");

  if (!heightInput || !weightInput) return;

  var heightCm = parseFloat(heightInput.value);
  var weightKg = parseFloat(weightInput.value);

  if (heightCm > 0 && weightKg > 0) {
    var heightM = heightCm / 100;
    var bmi = (weightKg / (heightM * heightM)).toFixed(1);
    setText("bmi-result", bmi);

    var status = "Normal Weight";
    if (bmi < 18.5) status = "Underweight";
    else if (bmi >= 25 && bmi < 30) status = "Overweight";
    else if (bmi >= 30) status = "Obese";

    setText("bmi-status", status);
  } else {
    setText("bmi-result", "Enter valid numbers");
  }
}