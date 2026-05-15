function openFaq(button, id) {
    var answers = document.getElementsByClassName("answer");
    for (var i = 0; i < answers.length; i++) {
        answers[i].style.maxHeight = "0";
        answers[i].style.padding = "0 10px";
    }
    var answer = document.getElementById(id);
    answer.style.maxHeight = "250px";
    answer.style.padding = "10px";
}
