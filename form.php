<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="stylesheet" href="allStyle.css">
    <link rel="stylesheet" href="formStyle.css">
    <title>Sign in</title>
</head>
<body>
    <header>
        
    <p><a id="title" href="index.php">LeT's LeArN!</a></p>
        <ul id="pages">
            <li><a href="form.php" id="signin">Sign in</a></li>
        </ul>

    </header>

    <main>
        <div id="first"></div>
        <div id="second"></div>
        <form method="post">
            <label for="email">Email</label>
            <input type="email" id="email" name="email">

            <label for="password">Password</label>
            <input type="password" id="password" name="password">

            <label for="gender" id="genderLabel">Gender</label>
            <p id="maleLabel">Male</p>
            <input type="radio" name="gender" id="male" value="Male">
            <p id="femaleLabel" >Female</p>
            <input type="radio" name="gender" id="female" value="female">

            <label for="motherLanguage">Mother Language</label>
            <select name="motherLanguage" id="motherLanguage">
                <option value="Arabic">Arabic</option>
                <option value="English">English</option>
                <option value="Turkish">Turkish</option>
                <option value="German">German</option>
                <option value="Japanese">Japanese</option>
                <option value="French">French</option>
                <option value="Spanish">Spanish</option>


            </select>

            <label for="secondLanguage" >Second Language</label>
            <select name="secondLanguage" id="secondLanguage">
                <option value="Arabic">Arabic</option>
                <option value="English">English</option>
                <option value="Turkish">Turkish</option>
                <option value="German">German</option>
                <option value="Japanese">Japanese</option>
                <option value="French">French</option>
                <option value="Spanish">Spanish</option>


            </select>
            <input type="submit" value="Submit" id="submit" name="submit">


            <?php
            if(isset($_POST["submit"])){
            $dsn = 'mysql:host=localhost;';
            $username = 'root';
            $password = '';
            
            $email = $_POST["email"];
            $passwordd = $_POST["password"];
            $gender = $_POST["gender"];
            $mother_language = $_POST["motherLanguage"];
            $second_language = $_POST["secondLanguage"];


            try {
                $pdo = new PDO($dsn, $username, $password);
                $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
                
                try {
                    $dbname="letslearn";
                    $stmt = $pdo->query("SHOW DATABASES LIKE '$dbname'");
                    if ($stmt->rowCount() > 0) {
                        $pdo->exec("USE $dbname");
                        $sql = $pdo->prepare("INSERT INTO users (email,password,gender,mother_language,second_language) VALUES (:email,:pwd,:gender,:mother_language,:second_language)");
                        $sql->bindParam(':email', $email);
                        $sql->bindParam(':pwd', $passwordd);
                        $sql->bindParam(':gender', $gender);
                        $sql->bindParam(':mother_language', $mother_language);
                        $sql->bindParam(':second_language', $second_language);
                        $sql->execute();
                        header("Location:realindex.php");
                        
                    } else {
                        $pdo->exec("CREATE DATABASE $dbname");
                        $pdo->exec("USE $dbname");
                        $pdo->exec("CREATE TABLE users(
                        id INT PRIMARY KEY AUTO_INCREMENT,
                        email VARCHAR(255) UNIQUE,
                        password VARCHAR(255),
                        gender VARCHAR(8),
                        mother_language VARCHAR(20),
                        second_language VARCHAR(20)
                        )");
                        $sql = $pdo->prepare("INSERT INTO users (email,password,gender,mother_language,second_language) VALUES (:email,:password,:gender,:mother_language,:second_language)");
                        $stmt->bindParam(':email', $email);
                        $stmt->bindParam(':password', $passwordd);
                        $stmt->bindParam(':gender', $gender);
                        $stmt->bindParam(':mother_language', $mother_language);
                        $stmt->bindParam(':second_language', $second_language);
                        $stmt->execute();
                        header("Location:realindex.php");

                    }
                } catch (PDOException $e) {
                    echo "Error: " . $e->getMessage();
                }
            } catch (PDOException $e) {
                die("Connection failed: " . $e->getMessage());
            }

        }
        
            ?>




        </form>
    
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
    
</body>
</html>