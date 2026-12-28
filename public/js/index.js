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
        let inputFullName = prompt(" enter full name")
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
            console.log("worng name");
            continue;
        }
        let words = inputFullName.split(" ")
        for (let i = 0 ; i < words.length ; i++){
            words[i] = words[i].charAt(0).toUpperCase()+words[i].slice(1).toLowerCase()
        }
         fullName = words.join(" ")
         console.log(fullName);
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