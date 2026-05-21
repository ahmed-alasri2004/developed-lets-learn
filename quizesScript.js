let gamesCont = document.querySelector("#games");
let games = document.getElementsByClassName("#game");
let trueOrFalseGame = document.querySelector("#trueOrFalse");
let words = JSON.parse(localStorage.getItem("words"));
let i = 0;
let pressed = false;
let answerRandom;
let randomMeanings=[-1];


function firstOption(){
    if(i < words.length)
    {
    if(1 == answerRandom){
        // document.querySelector("#correctAnswer").innerText = "Correct Answer";
        words[i].learningStage++;
        i = i + 1;
        return showQuestion2();
        

    }
    else{
        document.querySelector("#correctAnswer2").innerText = "Wrong Answer";
        words[i].learningStage= 0;
        // console.log(i);
        
    }
}}
function secondOption(){
    if(i < words.length)
    {
    if(2 == answerRandom){
        // document.querySelector("#correctAnswer").innerText = "Correct Answer";
        words[i].learningStage++;
        i = i + 1;
        return showQuestion2();
        

    }
    else{
        document.querySelector("#correctAnswer2").innerText = "Wrong Answer";
        words[i].learningStage= 0;
        // console.log(i);
        
    }
}


 }
 function thirdOption(){
    if(i < words.length)
    {
    if(3 == answerRandom){
        // document.querySelector("#correctAnswer").innerText = "Correct Answer";
        words[i].learningStage++;
        i = i + 1;
        return showQuestion2();
        

    }
    else{
        document.querySelector("#correctAnswer2").innerText = "Wrong Answer";
        words[i].learningStage= 0;
        // console.log(i);
        
       }   }
}
function fourthOption(){
    if(i < words.length)
    {
    if(4 == answerRandom){
        // document.querySelector("#correctAnswer").innerText = "Correct Answer";
        words[i].learningStage++;
        i = i + 1;
        return showQuestion2();
        

    }
    else{
        document.querySelector("#correctAnswer2").innerText = "Wrong Answer";
        words[i].learningStage= 0;
        // console.log(i);
        
       }   }
}






function multichoice(){
    gamesCont.remove();
    let game = document.createElement("div");
    game.classList.add("quiz");
    game.id = "quiz2";
    document.querySelector("main").append(game);

    let question= document.createElement("h1");
    question.id = "question2";
    // question.innerText ="What does \"cag\" mean:";
    game.append(question);

    let correctAnswer = document.createElement("h2");
    correctAnswer.id = "correctAnswer2";
    correctAnswer.innerText = "Correct answer"
    game.append(correctAnswer);


    let firstChoice = document.createElement("button");
    firstChoice.id = "firstChoice";
    firstChoice.classList.add("choices");
    firstChoice.onclick ="firstOption()";
    firstChoice.setAttribute("onclick" , "firstOption()");
    game.append(firstChoice);

    let secondChoice = document.createElement("button");
    secondChoice.id = "secondChoice";
    secondChoice.classList.add("choices");
    secondChoice.setAttribute("onclick" , "secondOption()");
    game.append(secondChoice);

    let thirdChoice = document.createElement("button");
    thirdChoice.id = "thirdChoice";
    thirdChoice.classList.add("choices");
    thirdChoice.setAttribute("onclick" , "thirdOption()");
    game.append(thirdChoice);

    let fourthChoice = document.createElement("button");
    fourthChoice.id = "fourthChoice";
    fourthChoice.classList.add("choices");
    fourthChoice.setAttribute("onclick" , "fourthOption()");
    game.append(fourthChoice);

    showQuestion2();

    
}
function showQuestion2(){
    if( i < words.length){
    let choices = document.getElementsByClassName("choices");
    document.querySelector("#correctAnswer2").innerText = "";
    answerRandom = Math.floor(Math.random()*(4)+1);
    let randomMeaning = Math.floor(Math.random()*(words.length));
    let word = words[i].word;
    if(randomMeaning == i){
        if(i < words.length-1){
        randomMeaning++;
        }
        else{
            randomMeaning--;
        }
    }
    document.querySelector("#question2").innerText ="What does \""+ word+"\" mean?";
    if(answerRandom == 1){
        document.querySelector("#firstChoice").innerText =words[i].meaning;
        for(let y = 0 ; y < 4; y++){
            randomMeaning = Math.floor(Math.random()*(words.length));
            if(y != 0){
                for(let r = 0; r < randomMeanings.length;r++){
                    for(let m = 0 ; m < randomMeanings.length ;m++){
                        if(randomMeaning == randomMeanings[m] || randomMeaning == i ){
                            randomMeaning = Math.floor(Math.random()*(words.length));  
                        }
                    }
                
                }
                randomMeanings.push(randomMeaning);
                choices[y].innerText = words[randomMeaning].meaning;
            }

        }
        }
    else if(answerRandom == 2){
        document.querySelector("#secondChoice").innerText =words[i].meaning;
        for(let y = 0 ; y < 4; y++){
            randomMeaning = Math.floor(Math.random()*(words.length));
            if(y != 1){
                for(let r = 0; r < randomMeanings.length;r++){
                    for(let m = 0 ; m < randomMeanings.length ;m++){
                        if(randomMeaning == randomMeanings[m] || randomMeaning == i ){
                            randomMeaning = Math.floor(Math.random()*(words.length));  
                        }
                    }
                
                }
                randomMeanings.push(randomMeaning);



                choices[y].innerText = words[randomMeaning].meaning;
            }

        }
        
        }
    else if(answerRandom == 3){
        document.querySelector("#thirdChoice").innerText =words[i].meaning;
        for(let y = 0 ; y < 4; y++){
            randomMeaning = Math.floor(Math.random()*(words.length));
            if(y != 2){
                for(let r = 0; r < randomMeanings.length;r++){
                    for(let m = 0 ; m < randomMeanings.length ;m++){
                        if(randomMeaning == randomMeanings[m] || randomMeaning == i ){
                            randomMeaning = Math.floor(Math.random()*(words.length));  
                        }
                    }
                
                }
                randomMeanings.push(randomMeaning);


                choices[y].innerText = words[randomMeaning].meaning;
            }

        }
        }
    else if(answerRandom == 4){
        document.querySelector("#fourthChoice").innerText =words[i].meaning;
        for(let y = 0 ; y < 4; y++){
            randomMeaning = Math.floor(Math.random()*(words.length));
            if(y != 3){
                for(let r = 0; r < randomMeanings.length;r++){
                    for(let m = 0 ; m < randomMeanings.length ;m++){
                        if(randomMeaning == randomMeanings[m] || randomMeaning == i ){
                            randomMeaning = Math.floor(Math.random()*(words.length));  
                        }
                    }
                
                }
                randomMeanings.push(randomMeaning);


                choices[y].innerText = words[randomMeaning].meaning;
            }

        }
        }
    }
    else{
        
            document.querySelector("#question2").innerText = 'We have finished';
            localStorage.setItem("words",JSON.stringify(words));
    }
        console.log(answerRandom);

}
 

function trueOrFalse(){
    gamesCont.remove();
    let game = document.createElement("div");
    game.classList.add("quiz");
    game.id = "quiz1";
    document.querySelector("main").append(game);

    let question= document.createElement("h1");
    question.id = "question";
    game.append(question);

    let correctAnswer = document.createElement("h2");
    correctAnswer.id = "correctAnswer";
    game.append(correctAnswer);
    

    let right = document.createElement("button");
    right.id = "rightbtn";
    right.classList.add("choicebtn");
    right.setAttribute("onclick","chackAnswerTrue()");
    game.append(right);
    let rightimg = document.createElement("img");
    rightimg.src = "images/check.png";
    right.append(rightimg);

    let wrong = document.createElement("button");
    wrong.id = "wrongbtn";
    wrong.classList.add("choicebtn");
    wrong.setAttribute("onclick","chackAnswerWrong()");
    game.append(wrong);
    let wrongimg = document.createElement("img");
    wrongimg.src = "images/wrong.png";
    wrong.append(wrongimg);

    showQuestion();
}


function showQuestion()
{       if( i < words.length){


        correctAnswer.innerText = "";
        answerRandom = Math.floor(Math.random()*(2));
        let randomMeaning = Math.floor(Math.random()*(words.length));
        let word = words[i].word;
        if(randomMeaning == i){
            if(i < words.length-1){
            randomMeaning++;
            }
            else{
                randomMeaning--;
            }
        }
        if(answerRandom == true){
        document.querySelector("#question").innerText ="\""+ word+"\" meanes \"" + words[i].meaning+ "\".";
        }
        else{
            document.querySelector("#question").innerText ="\""+word+"\" meanes \"" + words[randomMeaning].meaning+ "\".";
        }

    }
    else{
        document.querySelector("#question").innerText = 'We have finished';
        localStorage.setItem("words",JSON.stringify(words));
    }   
            
            
        
        
}

function chackAnswerTrue(){

    if(i < words.length)
    {
    if(true == answerRandom){
        // document.querySelector("#correctAnswer").innerText = "Correct Answer";
        words[i].learningStage++;
        i = i + 1;
        return showQuestion();
        

    }
    else{
        document.querySelector("#correctAnswer").innerText = "Wrong Answer";
        words[i].learningStage= 0;
        // console.log(i);
        
    }
}
}

function chackAnswerWrong(){

    if(i < words.length){
    if(false == answerRandom){
        // document.querySelector("#correctAnswer").innerText = "Correct Answer";
        
        // console.log(i);
        words[i].learningStage++;
        i = i + 1;
        return showQuestion();
    }
    else{
        document.querySelector("#correctAnswer").innerText = "Wrong Answer";
        words[i].learningStage= 0;
        // console.log(i);
        
    }
    }
    else{
        return showQuestion();
    }

}


function clicked(){
    pressed = true;
}


 

