let a = prompt("Enter first number")
let b = prompt("Enter second number")
if (isNaN(a) || isNaN(b)){
    throw SyntaxError("Sorry it is not allowed")
}
let sum = parseInt(a) + parseInt(b)

function main() {
    let x = 1
try {
console.log("The sum is",sum*x)
return true
} catch (error) {
    console.log("An error occurred")
    return false
}
finally{
    console.log("files are being closed")
}
}
let c = main()