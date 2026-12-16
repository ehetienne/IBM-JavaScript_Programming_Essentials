let length;
let width;

function calculateArea() {
    length = parseFloat(document.getElementById('length').value);
    width = parseFloat(document.getElementById("width").value);

    let area = length * width;

    if (length === width) {
        document.getElementById("result").innerText = `This is a square with an area of ${area}`;
    } else {
        document.getElementById("result").innerText = `This is a rectangle with an area of ${area}`;
    }
}
