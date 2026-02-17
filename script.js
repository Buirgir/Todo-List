console.log("works");



function addToList()
{
    let inputField = document.getElementById("todo");
    let choreField = document.createElement("li");
    choreField.appendChild(document.createTextNode(inputField.value));
    document.querySelector("ul").appendChild(choreField)
}