// //call use

// const name1={
//   firstName: "prashant",
//   lastName: "kumar",
//   fullName: function(){
//     console.log(this.firstName + " " + this.lastName);
//   }
// }

// name1.fullName();

// const name2={
//   firstName: "chandan",
//   lastName: "sharma"
// }

// //function borrowing
// name1.fullName.call(name2);




// // call next method

// const name1={
//   firstName: "prashant",
//   lastName: "kumar"
// }

// let fullName= function(homestate){
//   console.log(this.firstName + " " + this.lastName +  " from " + homestate);
// }

// fullName.call(name1, "bihar");

// const name2={
//   firstName: "chandan",
//   lastName: "sharma"
// }

// //function borrowing
// fullName.call(name2, "india");    // second argument is passed for function parameter



// // apply method

// const name1={
//   firstName: "prashant",
//   lastName: "kumar"
// }

// let fullName= function(homestate, otherstate){
//   console.log(this.firstName + " " + this.lastName +  " from " + homestate + ", " + otherstate);
// }

// fullName.apply(name1, ["bihar", "kashmir"]);

// const name2={
//   firstName: "chandan",
//   lastName: "sharma"
// }

// //function borrowing
// fullName.apply(name2, ["india", "ladakh"]);    // second argument is passed as an arry for function parameter.




// bind method

const name1={
  firstName: "prashant",
  lastName: "kumar"
}

let fullName= function(homestate, otherstate){
  console.log(this.firstName + " " + this.lastName +  " from " + homestate + ", " + otherstate);
}

const name2={
  firstName: "chandan",
  lastName: "sharma"
}

//function borrowing

let name1FullName= fullName.bind(name1,"bihar", "kashmir");
name1FullName();
console.log(name1FullName)