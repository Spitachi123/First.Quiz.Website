function revealSecond() {
  const second = document.getElementById("second");
  second.style.display = "block";
  second.scrollIntoView({ behavior: "smooth" });
}
function pageChange() {
  const selectedPage = document.getElementById("selectRound").value;
  if (selectedPage !== "#") {
    window.location.href = selectedPage;
  }
  else{
    alert("Please select a round!")
  }
}
function showQuestion() {
  const buttons = document.querySelectorAll('.question');
  buttons.forEach(button => {
    button.style.display = 'inline-block';
  });
  document.getElementById('showQn').style.display = 'none';
}
