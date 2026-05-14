function showAlert() {
    alert("Hello, world!");
}

function makeBigger() {
    document.getElementById("textArea").style.fontSize = "24pt";
}

function makeFancy() {
    alert("Radio button changed!");

    let text = document.getElementById("textArea");

    if(document.getElementById("fancy").checked) {
        text.style.fontWeight = "bold";
        text.style.color = "blue";
        text.style.textDecoration = "underline";
    }
    else {
        text.style.fontWeight = "normal";
        text.style.color = "black";
        text.style.textDecoration = "none";
    }
}

function makeMoo() {
    let textArea = document.getElementById("textArea");
    
    let text = textArea.value.toUpperCase();

    let sentence = text.split(".");

    for(let i = 0; i < sentence.length - 1; i++) {
        let words = sentence[i].trim().split(" ");

        words[words.length - 1] += "-Moo";

        sentence[i] = words.join(" ");
    }
    textArea.value = sentence.join(".");
}