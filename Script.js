let currentQuestion = 1;

// Next Question
function nextQuestion(){

    if(currentQuestion == 1){

        if(
            !document.getElementById("q1a").checked &&
            !document.getElementById("q1b").checked &&
            !document.getElementById("q1c").checked
        ){
            alert("Please answer Question 1");
            return;
        }
    }

    if(currentQuestion == 2){

        if(
            !document.getElementById("q2a").checked &&
            !document.getElementById("q2b").checked &&
            !document.getElementById("q2c").checked
        ){
            alert("Please answer Question 2");
            return;
        }
    }

    if(currentQuestion == 3){

        if(
            !document.getElementById("q3a").checked &&
            !document.getElementById("q3b").checked &&
            !document.getElementById("q3c").checked
        ){
            alert("Please answer Question 3");
            return;
        }
    }

    if(currentQuestion == 4){

        if(
            !document.getElementById("q4a").checked &&
            !document.getElementById("q4b").checked &&
            !document.getElementById("q4c").checked
        ){
            alert("Please answer Question 4");
            return;
        }
    }

     

    document.getElementById("q" + currentQuestion).style.display = "none";

    currentQuestion++;

    document.getElementById("q" + currentQuestion).style.display = "block";

    document.getElementById("questionNumber").innerHTML =
    "Question " + currentQuestion + " of 5";
}

// Previous Question
function previousQuestion(){

    document.getElementById("q" + currentQuestion).style.display = "none";

    currentQuestion--;

    document.getElementById("q" + currentQuestion).style.display = "block";

    document.getElementById("questionNumber").innerHTML =
    "Question " + currentQuestion + " of 5";
}

// Check Quiz
function checkQuiz(){

    let score = 0;
    let marks = 0;

    if(document.getElementById("q1b").checked){
        score++;
        marks += 5;
    }

    if(document.getElementById("q2b").checked){
        score++;
        marks += 5;
    }

    if(document.getElementById("q3b").checked){
        score++;
        marks += 5;
    }

    if(document.getElementById("q4a").checked){
        score++;
        marks += 5;
    }

    if(document.getElementById("q5c").checked){
        score++;
        marks += 5;
    }

    let wrong = 5 - score;
    let percentage = (marks / 25) * 100;

    document.getElementById("quiz").style.display = "none";
    document.getElementById("resultSection").style.display = "block";

    document.getElementById("correct").innerHTML = score;
    document.getElementById("wrong").innerHTML = wrong;
    document.getElementById("marks").innerHTML = marks + "/25";
    document.getElementById("percent").innerHTML = percentage + "%";

    document.getElementById("progress").style.width = percentage + "%";

    if(percentage >= 90){
        document.getElementById("grade").innerHTML = "A+";
        document.getElementById("message").innerHTML = "🏆 Outstanding!";
    }
    else if(percentage >= 80){
        document.getElementById("grade").innerHTML = "A";
        document.getElementById("message").innerHTML = "🔥 Excellent!";
    }
    else if(percentage >= 70){
        document.getElementById("grade").innerHTML = "B";
        document.getElementById("message").innerHTML = "👍 Good Job!";
    }
    else if(percentage >= 60){
        document.getElementById("grade").innerHTML = "C";
        document.getElementById("message").innerHTML = "🙂 Keep Practicing!";
    }
    else{
        document.getElementById("grade").innerHTML = "F";
        document.getElementById("message").innerHTML = "😢 Better Luck Next Time!";
    }
}

// Restart
function restartQuiz(){
    location.reload();
}

function enableNext(question){

    if(question == 5){
        document.getElementById("submit").disabled = false;
    }
    else{
        document.getElementById("next" + question).disabled = false;
    }

}