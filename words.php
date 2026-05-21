<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="wordsStyle.css">
    <link rel="stylesheet" href="allStyle.css">
    <title>Words</title>
</head>
<body>
    <header>
        
    <p><a id="title" href="index.php">LeT's LeArN!</a></p>
        <ul id="pages">
            <li><a href="words.php">Words</a></li>
            <li><a href="flashcards.php">Flashcards</a></li>
            <li><a href="quizes.php">Quizes</a></li>
            <li><a href="form.php" id="signin">Sign in</a></li>
        </ul>

    </header>

    <main>
        <h2 id="wordCount"></h2>
        
        <input type="text" id="search" placeholder="Search ">
        <button id="searchbtn" onclick="search();"> <img src="images/find.png"></button>
        <input type="button" value="Add a new word" id="add" onclick="addANewWord();">
        <form>
            <p>New Word</p>
            <label for="inputWord">The word</label>
            <input type="text" id="inputWord" placeholder="Enter the word">
            <label for="inputMeaning">The meaning</label>
            <input type="text" id="inputMeaning" placeholder="Enter the meaning">
            <label for="inputExample">An example</label>
            <input type="text" id="inputExample" placeholder="Enter the example">
            <input type="button" value="create" id="create" onclick="make()">
        </form>
        <div id="container"></div>

        
    </main>

    <footer>
        <div class="insta">
            <img src="Images/insta.png" alt="insta logo" class="logo">
            <p class="instaname">a9x.x8</p>
        </div>

        <div class="facebook">
            <img src="Images/facebook.png" alt="facebook logo" class="logo" >
            <p class="facebookname">ahmedalasri</p>
       </div>
        <div class="gmail">
            <img src="Images/gmail.png" alt="gmail logo" class="logo">
            <p class="emailname">ahmedadelalasri@gmail.com</p>
        </div>
        <p class="copy">©2024 let's learn, All rights reserved</p>

    </footer>
    
    <script src="wordsScript.js"></script>
</body>
</html>