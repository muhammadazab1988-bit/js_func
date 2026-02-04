let score = 0;
function enterScoreF() {
  let enterScore = +prompt("Enter Score (0-100) :");
  score = enterScore;
  if (score > 100) {
    score = 100;
  }
  let attendance = confirm("Good Attendance ?");
  if (attendance == true) {
    score = score + 3;
    console.log("SCORE IS : " + score);
  }

  let grade;
  let stus;

  if (score >= 90) {
    grade = "A";
  } else if (score >= 80) {
    grade = "B";
  } else if (score >= 70) {
    grade = "C";
  } else if (score >= 60) {
    grade = "D";
  } else {
    grade = "F";
  }
  console.log("GRADE IS : " + grade);

  if (score >= 50) {
    stus = "PASS";
  } else {
    stus = "FAIL";
  }
  console.log("STATUS IS : " + stus);
}
