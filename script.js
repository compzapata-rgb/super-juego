const questions = [
  {
    text: "¿Cuál es la función principal del primer en uñas acrílicas?",
    answers: [
      { text: "Mejorar la adherencia", correct: true },
      { text: "Dar brillo", correct: false },
      { text: "Cambiar el color", correct: false }
    ]
  },
  {
    text: "¿Qué característica distingue al Soft Gel de las uñas acrílicas?",
    answers: [
      { text: "Es más flexible y ligero", correct: true },
      { text: "Es más pesado y rígido", correct: false },
      { text: "Se aplica solo con monómero", correct: false }
    ]
  },
  {
    text: "¿Cuál es un error común al colocar tips de Soft Gel?",
    answers: [
      { text: "No eliminar el brillo de la uña natural", correct: true },
      { text: "Aplicar base gel", correct: false },
      { text: "Usar lámpara UV", correct: false }
    ]
  }
];

let current = 0;

function loadQuestion() {
  const q = questions[current];
  document.getElementById("questionText").textContent = q.text;

  const answersDiv = document.getElementById("answers");
  answersDiv.innerHTML = "";
  document.getElementById("feedback").textContent = "";
  document.getElementById("nextBtn").style.display = "none";

  q.answers.forEach((a, i) => {
    const btn = document.createElement("button");
    btn.textContent = a.text;
    btn.onclick = () => checkAnswer(a.correct);
    answersDiv.appendChild(btn);
  });
}

function checkAnswer(correct) {
  const feedback = document.getElementById("feedback");
  if (correct) {
    feedback.innerHTML = "🌟 ¡Muy bien! ¡Respuesta correcta! 🌟";
    feedback.className = "correct";
  } else {
    feedback.innerHTML = "❌ Respuesta incorrecta. Intenta nuevamente.";
    feedback.className = "wrong";
  }

  document.getElementById("nextBtn").style.display = "block";
}

function nextQuestion() {
  current++;
  if (current >= questions.length) {
    document.querySelector('.card').innerHTML = "<h2>🎉 ¡Has completado el quiz! 🎉<br>Excelente trabajo 💅";
    return;
  }
  loadQuestion();
}

loadQuestion();
