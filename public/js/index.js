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

let run = true

while (run) {
    let choice = prompt("welcom to JpMorgan Chase \n 1-log in \n 2-sign up \n 3-change password \n 4-exit")
    if (choice === null) {
        break;
    }
    choice = choice.trim().toLowerCase()
    switch (choice) {
        case "1" :
        case "log in" :
        break;
        
        case "2" :
        case "sign up" :
        break;
        
        case "3" :
        case "change password" :
        break;

        case "4" :
        case "exit" :
            run = false;
            console.log("thala");
            
        break;

        default:
            console.log("invalid choice");
            
            break
    }
}