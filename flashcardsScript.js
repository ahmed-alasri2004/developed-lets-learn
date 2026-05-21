function show(){
    let flashcards = JSON.parse(localStorage.getItem("words"));

    if(flashcards.length == 0)
    {
        let warn = document.createElement("h1");
        warn.id = "warn";
        warn.innerText = "!There are no words!";
        // document.querySelector("#wordCount").remove();
        document.querySelector("#flashcards").append(warn);
        localStorage.setItem("count" , "0") ;

    }
    else
    {
        for(let i = 0 ; i < flashcards.length ;i++)
        {
            
            let word = flashcards[i].word ;
            let meaning = flashcards[i].meaning ;
            let example = flashcards[i].example;
            let count = flashcards[i].id;

            let flashcard = document.createElement("div");
            flashcard.setAttribute("class" , "flashcard");
            flashcard.id = "a"+String(i);
            flashcard.style.right = String(flashcards.length*550-(550*i))+"px";
            document.querySelector("#flashcards").append(flashcard);
            // flashcard.style.marginRight =String(i*40)+ "px";
            // if(i==0){
            //     flashcard.style.left = "500px";
            // }
            

            let front = document.createElement("div");
            front.setAttribute("id","front");
            front.setAttribute("class", "face");
            flashcard.append(front);

            let h2 = document.createElement("h2");
            h2.innerText = word;
            front.append(h2);

            let p = document.createElement("p");
            p.innerText = example;
            front.append(p);

            let h6 = document.createElement("h6");
            h6.innerText = "Hover to see the meaning";
            front.append(h6)

            let back = document.createElement("div");
            back.setAttribute("id","back");
            back.setAttribute("class", "face");
            flashcard.append(back);

            let h22 = document.createElement("h2");
            h22.innerText = meaning;
            back.append(h22);
            
        }
    }

}

function next(){
    if(JSON.parse(localStorage.getItem("words")) != 0){
    if(current != JSON.parse(localStorage.getItem("words")).length-1){
    document.getElementById("a"+String(JSON.parse(localStorage.getItem("words")).length-1-current)).children.item(0).classList.remove("next");
    document.getElementById("a"+String(JSON.parse(localStorage.getItem("words")).length-1-current)).children.item(1).classList.remove("next");



    document.getElementById("a"+String(JSON.parse(localStorage.getItem("words")).length-2-current)).children.item(0).classList.add("next");
    document.getElementById("a"+String(JSON.parse(localStorage.getItem("words")).length-2-current)).children.item(1).classList.add("next");

    for(let i = JSON.parse(localStorage.getItem("words")).length-1; i >= 0; i--){
    let id = "a"+String(i);
    
    document.getElementById(id).style.transform = "translate("+String(550*(current+1))+"px)";
    }
    
    current = current +1;
}
    }
}


function previous(){
    if(JSON.parse(localStorage.getItem("words")) != 0){
    if(current != 0){
        document.getElementById("a"+String(JSON.parse(localStorage.getItem("words")).length-1-current)).children.item(0).classList.remove("next");
    document.getElementById("a"+String(JSON.parse(localStorage.getItem("words")).length-1-current)).children.item(1).classList.remove("next");



        document.getElementById("a"+String(JSON.parse(localStorage.getItem("words")).length-current)).children.item(0).classList.add("next");
    document.getElementById("a"+String(JSON.parse(localStorage.getItem("words")).length-current)).children.item(1).classList.add("next");
    for(let i = JSON.parse(localStorage.getItem("words")).length-1; i >= 0; i--){
        let id = "a"+String(i);
        
        document.getElementById(id).style.transform = "translate("+String(550*(current-1))+"px)";
        }
    
    current = current - 1;
    }
}


}

show();
var current = 0;
function l(){
    console.log(current);
}