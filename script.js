// function greet(name) {
//     return "Hello " + name;
// }
// function process(fn) {
//     console.log(fn("Priya"));
// }
// process(greet);

function greet1(user) {
  return `Welcome ${user.name}, Age: ${user.age}, Course: ${user.course}`;
}

function process(fun) {
  let result = fun({
    name: "Priya",
    age: 20,
    course: "MCA"
  });

  console.log(result);
  document.getElementById('higher').innerText = result;
}

process(greet1);


// function greet1(name, age, course) {
//   return "Welcome " + name + ", Age: " + age + ", Course: " + course;
// }

// function process(fun) {
//   let result = fun("Priya", 20, "MCA");
//   console.log(result);
//   document.getElementById('higher').innerText = result;
// }

// process(greet1);
