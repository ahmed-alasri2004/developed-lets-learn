function addANewWord()
{
    document.querySelector("form").style.display = "block";
    document.querySelector("#add").style.display = "none";
    if(JSON.parse(localStorage.getItem("words")).length ==  0)
    {
        document.querySelector("#warn").setAttribute("style", "display: none;");
    }
    else
    {
        document.querySelector("#container").remove();
    }
    document.querySelector("#search").remove();
    document.querySelector("#searchbtn ").remove();
    
    
}

function search()
{   if(JSON.parse(localStorage.getItem("words")) != 0 ){
    document.querySelector("#container").remove(); 
    
    let search = document.querySelector("#search").value;
    let words = JSON.parse(localStorage.getItem("words"));
    let result;
    for(let i = 0 ; i < words.length ; i++)
    {
        if(search == words[i].word)
        {
            result = i;
            break;

        }
        else
        {
            result = -1;
        }
        
    }

    if(result != -1)
    {

        let inputWord = words[result].word ;
        let inputMeaning = words[result].meaning ;
        let inputExample = words[result].example;
        let count = words[result].id; 

        let container = document.createElement("div");
        container.setAttribute("id" , "container");
        document.querySelector("main").append(container)

        let sect = document.createElement("div");
        sect.setAttribute("class" , "word");
        sect.id = String(count);
        container.append(sect);

        let word = document.createElement("p");
        word.innerText = "Word: " + inputWord;
        sect.append(word);

        let meaning = document.createElement("p");
        meaning.innerText ="Meaning: " + inputMeaning;
        sect.append(meaning);

        let example = document.createElement("p");
        example.innerText = "Example: " + inputExample;
        sect.append(example);

        let deleted = document.createElement("input");
        deleted.type = "button";
        deleted.setAttribute("onclick" , "deleted.call(this);");
        deleted.setAttribute("class","delete");
        deleted.value = "delete";
        sect.append(deleted);
        searched =1;
    }
    else
    {
        let container = document.createElement("div");
        container.setAttribute("id" , "container");
        document.querySelector("main").append(container)

        let h1 = document.createElement("h1");
        h1.innerText = "The word \""+search+"\" does not Exist.";
        h1.id= "error"
        container.append(h1)
        searched =2;

    }
}
}


function make()
{
    if(exist() == true)
    {
        alert("This word was created before!");

    }
    else
    {
        let count = Number(localStorage.getItem("count")) + 1;
        localStorage.setItem("count" , String(count));

        if(document.querySelector("#inputWord").value == "" || document.querySelector("#inputMeaning").value== "")
        {
            alert("One of the fields is empty. Please fill it.");
        } 
        else
        {
            let word = 
            { 
                word: document.querySelector("#inputWord").value,
                meaning: document.querySelector("#inputMeaning").value,
                example: document.querySelector("#inputExample").value,
                learningStage: 0,
                id: count
            }

            let words = JSON.parse(localStorage.getItem("words"));
            words.push(word);
            localStorage.setItem("words",JSON.stringify(words));
            
            alert("The word \"" + word.word + "\" has been created! " );
            document.querySelector("#inputWord").value= "";
            document.querySelector("#inputMeaning").value ="";
            document.querySelector("#inputExample").value ="";
            location.reload();
        }
    }
} 

function exist()
{
    let words = JSON.parse(localStorage.getItem("words"));
    for(let i = 0; i < words.length ; i++)
    {
        if(document.querySelector("#inputWord").value == words[i].word )
        {
            return true;
        }
    }
    return false;
}


function show()
{
    if(shown == false)
    {
        let words = JSON.parse(localStorage.getItem("words"));
        if(words.length == 0)
        {
            let warn = document.createElement("h1");
            warn.id = "warn";
            warn.innerText = "There are no words!";
            document.querySelector("main").append(warn);
            localStorage.setItem("count" , "0") ;

        }

        for(let i = 0 ; i < words.length ;i++)
        {
            
            let inputWord = words[i].word ;
            let inputMeaning = words[i].meaning ;
            let inputExample = words[i].example;
            let learningStage = words[i].learningStage;
            let count = words[i].id; 

            let sect = document.createElement("div");
            sect.setAttribute("class" , "word");
            sect.id = String(count);
            document.querySelector("#container").append(sect);

            let word = document.createElement("p");
            word.innerText = String(i+1)+".   Word: " + inputWord;
            sect.append(word);

            let meaning = document.createElement("p");
            meaning.innerText ="Meaning: " + inputMeaning;
            sect.append(meaning);

            let example = document.createElement("p");
            example.innerText = "Example: " + inputExample;
            sect.append(example);

            let stage = document.createElement("div");
            stage.classList.add("learningStage");
            // stage.innerText = " Learning Stage: "+words[i].learningStage;
            sect.append(stage);

            let stagePro = document.createElement("div");
            stagePro.classList.add("stagePro");
            stage.append(stagePro);
            
            let stagProStyle = document.getElementsByClassName("stagePro");
            if(learningStage < 5){
            stagProStyle[i].style.left = learningStage*40-200+"px";
            }
            else{
                stagProStyle[i].style.left = "0px";
            }



            

            let deleted = document.createElement("input");
            deleted.type = "button";
            deleted.setAttribute("onclick" , "deleted.call(this);");
            deleted.setAttribute("class","delete");
            deleted.value = "delete";
            sect.append(deleted);
            
            document.querySelector("#inputWord").value= "";
            document.querySelector("#inputMeaning").value ="";
            document.querySelector("#inputExample").value ="";

        }

        shown = true;
    }

}
function deleted()
{ 
    let clue = this.parentElement.id;
    let words = JSON.parse(localStorage.getItem("words"));

    for (let i = 0;i< words.length;i++)
    {
        if (String(words[i].id) == clue)
        {
            alert("The word \"" + String(words[i].word) + "\" has been deleted! " );
            words.splice(i , 1);    
        }
    }

    localStorage.setItem("words", JSON.stringify(words));
    location.reload();
}

let shown = false;
let searched = 0;
if(localStorage.getItem("count") == null)
{
    localStorage.setItem("count" , "0");
}
if(localStorage.getItem("words") == null)
{
    localStorage.setItem("words" , "[]");
}
show();
console.log(JSON.parse(localStorage.getItem("words")));
document.querySelector("#wordCount").innerText = "Word Count:"+JSON.parse(localStorage.getItem("words")).length;
