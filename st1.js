


function checkLetter() {
    let ch = document.getElementById("char").value.toLowerCase();

    if (ch === '') {
        document.getElementById("result").innerText = "Please enter a letter";
    }
    else if (ch >= 'a' && ch <= 'z') {
        if (ch === 'a' || ch === 'e' || ch === 'i' || ch === 'o' || ch === 'u') {
            document.getElementById("result").innerText = "It is a Vowel";
        } else {
            document.getElementById("result").innerText = "It is a Consonant";
        }
    }
    else {
        document.getElementById("result").innerText = "Invalid input";
    }
}
