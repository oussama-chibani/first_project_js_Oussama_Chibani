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

