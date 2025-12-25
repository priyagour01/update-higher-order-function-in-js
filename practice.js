function greet(name) {
    return "Hello " + name;
}

function process(fn) {
    console.log(fn("Priya"));
}
process(greet);

function greet1(user) {
    return `Welcome ${user.name}, Age: ${user.age}, Course: ${user.course}`;

}
function process1(fun) {
    let result = fun({
        name: "Priya",
        age: 23,
        course: "MCA"
    });
    console.log(result);
    document.getElementById('demo').innerText = result;
}

process1(greet1);