let totalPoints = 0;
let totalCredits = 0;

function addSubject() {
  const grade = Number(
    document.getElementById("grade").value
  );

  const credit = Number(
    document.getElementById("credit").value
  );

  totalPoints += grade * credit;
  totalCredits += credit;

  const cgpa = totalPoints / totalCredits;

  document.getElementById("result").innerHTML = `
    <h2>CGPA: ${cgpa.toFixed(2)}</h2>
    <p>Total Credits: ${totalCredits}</p>
  `;
}