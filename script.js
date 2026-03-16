let quizData = [];
function generateQuiz(){

    const topic = document.getElementById("topic").value;
    const difficulty = document.getElementById("difficulty").value;

    document.getElementById("loading").style.display = "block";

    // fetch(`generate_quiz.php?topic=${topic}&difficulty=${difficulty}`)
    fetch(`generate_quiz.php?topic=${encodeURIComponent(topic)}&difficulty=${difficulty}`)
    .then(res => res.json())
    .then(data => {

        document.getElementById("loading").style.display = "none";

        if(!data || !Array.isArray(data)){
            console.error("Invalid response", data);
            alert("Quiz generation failed");
            return;
        }

        quizData = data;

        const quizDiv = document.getElementById("quiz");
        quizDiv.innerHTML = "";

        data.forEach((q,index)=>{

            let html = `<p>${index+1}. ${q.question}</p>`;

            q.options.forEach(opt => {

                html += `
                <label>
                <input type="radio" name="q${index}" value="${opt}">
                ${opt}
                </label><br>
                `;

            });

            quizDiv.innerHTML += html;

        });

    })
    .catch(error => {
        document.getElementById("loading").style.display = "none";
        console.error(error);
        alert("Error generating quiz");
    });

}

function showHistory(){

let history = JSON.parse(localStorage.getItem("quizHistory")) || [];

let html = "<h3>Past Quizzes</h3>";

if(history.length === 0){
    html += "No quiz attempts yet.";
}else{

history.forEach((h,i) => {

html += `${i+1}. ${h.date} | ${h.topic} | Score: ${h.score}/${h.total}<br>`;

});

}

document.getElementById("history").innerHTML = html;

}
function submitQuiz(){

    let score = 0;
    let correctAnswers = "";

    quizData.forEach((q,index)=>{

        const selected = document.querySelector(`input[name="q${index}"]:checked`);

        if(selected && selected.value === q.correct){
            score++;
            correctAnswers += `Q${index+1}: Correct ✅ <br>
            Explanation: ${q.explanation}<br><br>`;
        }else{

            correctAnswers += `Q${index+1}: Wrong ❌ <br>
            Correct Answer: ${q.correct}<br>
            Explanation: ${q.explanation}<br><br>`;
        }

    });

    document.getElementById("result").innerHTML =
        `Score: ${score} / ${quizData.length} <br><br>
         ${correctAnswers}`;

   
    const quizResult = {
        topic: document.getElementById("topic").value,
        score: score,
        total: quizData.length,
        date: new Date().toLocaleString()
    };

    let history = JSON.parse(localStorage.getItem("quizHistory")) || [];
    history.push(quizResult);
    localStorage.setItem("quizHistory", JSON.stringify(history));

}