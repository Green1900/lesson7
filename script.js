const button = document.getElementById("nig");

const paragraph = document.getElementById("Hqp");

const button1 = document.getElementById("jfk");

const body = document.getElementById("ga");

button1.addEventListener("click", function() {
    paragraph.textContent = "Заклинание активировано!"
});

button.addEventListener("Click", function() {
    button.textContent = "sucess"
});

button.addEventListener("click", function() {
    button.style.backgroundColor = "darkblue"
});

button1.addEventListener("click", function() {
    button1.style.backgroundColor = "Green"
});

button.addEventListener("click", function() {
    body.style.backgroundColor = "white"
});

button1.style.background = "red"