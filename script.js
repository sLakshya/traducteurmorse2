
let dictionnaire={
    "a": ".-", "b": "-...","c": "-.-.","d": "-..",
    "e": ".",
    "f": "..-.","g": "--.","h": "....","i": "..",
    "j": ".---","k": "-.-","l": ".-..","m": "--","n": "-.",
    "o": "---","p": ".--.","q" : "--.-","r": ".-.","s": "...","t": "-",
    "u": "..-","v": "...-","w": ".--",
    "x": "-..-", "y": "-.--", "z": "--..", "1": ".----",
    "2": "..---", "3": "...--", "4": "....-", "5": ".....", "6": "-....",
    "7": "--...",
    "8": "---..",  "9": "----.",  "0": "-----", " ": " "
    };






let element = document.getElementById('a');
element.innerHTML="nouveau texte hahahahha";

let bouton=document.getElementById("bouton");
bouton.addEventListener('click', function(){
    element.innerHTML="<p><strong>KAKA</strong> HAHAHAHAAAAAHHHHHHH</p>";
});

let nom = document.getElementById('nom');
let nouveau=document.getElementById('nouveau');

let bouton2=document.getElementById('bouton 2');
bouton2.addEventListener('click', function(){
    let b =""
    for (i of nom.value){
        b+=dictionnaire[i]+" ";
    }
    nouveau.textContent="Traduction en morse: "+b;
})

nouveau.style.color="#000";