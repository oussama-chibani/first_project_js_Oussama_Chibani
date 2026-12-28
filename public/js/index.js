let users = []
let user = null
let speChars = ["#", "-", "+", "*", "/", "@"]

function exit(status) {
    if (status === null) {
        return true;
    }
    else if (status.trim().toLowerCase() === "exit") {
        return true;
    }
    return false;
}

function signUp() {
    let fullName = ""
    while (true) {
        let inputFullName = prompt(" enter full name:")
        if (exit(inputFullName)) {
            return;
        }
        inputFullName = inputFullName.trim()
        let removeSpace = inputFullName.split(" ").join("")
        if (removeSpace.length < 5) {
            console.log("worng try again");
            continue;
        }
        let hasError = false
        for (let i = 0; i < inputFullName.length; i++) {
            let character = inputFullName[i]
            if (!(character >= "a" && character <= "z" || character >= "A" && character <= "Z" || character === " ")) {
                hasError = true
                break;
            }
        }
        if (hasError) {
            console.log("worng name try again");
            continue;
        }
        let words = inputFullName.split(" ")
        for (let i = 0; i < words.length; i++) {
            words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1).toLowerCase()
        }
        fullName = words.join(" ")
        console.log(fullName);
        break;

    }
    let email = "";

    while (true) {
        let inputEmail = prompt("Enter your email:");
        if (exit(inputEmail)) {
            return;
        }

        inputEmail = inputEmail.trim().toLowerCase();

        if (inputEmail.includes(" ")) {
            console.log("No spaces allowed in the middle");
            continue;
        } else if (inputEmail.length < 10) {
            console.log("Email must have at least 10 characters");
            continue;
        } else if (inputEmail.split("@").length !== 2) {
            console.log("Email must contain exactly one @");
            continue;
        } else if (users.some(u => u.email === inputEmail)) {
            console.log("This email already exists");
            continue;
        }

        email = inputEmail;
        console.log(email);
        break;
    }
    let age = ""
    while (true) {
        let inpAge = prompt("enter your age:");
        if (exit(inpAge)) {
            return;
        } else if (inpAge.includes(" ")) {
            console.log("age cannot contain spaces");
            continue;
        } else if (inpAge.length >= 3 || inpAge.length === 0) {
            console.log("age must be between  1 and 2 digits");
            continue
        }
        let hasError = false;
        for (let i = 0; i < inpAge.length; i++) {
            let ageInp = inpAge[i];
            if (!(ageInp >= "0" && ageInp <= "9")) {
                hasError = true;
                break;
            }
        }
        if (hasError) {
            console.log("Age must contain only digits");
            continue;
        }
        age = Number(inpAge);
        console.log(age);
        break;
    }


    let password = "";

    while (true) {
        let setPwd = prompt("Set your password:");
        if (exit(setPwd)) {
            return;
        }

        setPwd = setPwd.trim();

        let hasSpecial = false;
        for (let i = 0; i < speChars.length; i++) {
            if (setPwd.includes(speChars[i])) {
                hasSpecial = true;
                break;
            }
        }

        if (setPwd.includes(" ")) {
            console.log("Password cannot contain spaces in the middle");
            continue;
        } else if (setPwd.length < 7) {
            console.log("Password must be at least 7 characters");
            continue;
        } else if (!hasSpecial) {
            console.log("Password must contain at least one special character");
            continue;
        }

        password = setPwd;
        console.log(password);
        break;
    }


}

let run = true

while (run) {
    let choice = prompt("welcome to JpMorgan Chase \n 1-log in \n 2-sign up \n 3-change password \n 4-exit")
    if (choice === null) {
        break;
    }
    choice = choice.trim().toLowerCase()
    switch (choice) {
        case "1":
        case "log in":
            break;

        case "2":
        case "sign up":
            signUp()
            break;

        case "3":
        case "change password":
            break;

        case "4":
        case "exit":
            run = false;
            console.log("thala");

            break;

        default:
            console.log("invalid choice");

            break
    }
}