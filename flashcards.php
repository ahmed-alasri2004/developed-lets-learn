<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="allStyle.css">
    <link rel="stylesheet" href="flashcardsStyle.css">
    <title>Flashcards</title>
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
        <h1>My Flashcards</h1>

        


        <div id="flashcards">
            <input type="button" value=">" class="move" id="next" onclick="next();">
            <input type="button" value="<" class="move" id="previous" onclick="previous();">

        </div>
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



    <script src="flashcardsScript.js"></script>
</body>
</html>