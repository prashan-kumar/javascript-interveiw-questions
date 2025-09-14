const name1={
  firstName: "prashant",
  lastName: "sharma"
}

const printFullName= function(){
  console.log(this.firstName + " " + this.lastName);
}

// let name1FullName= printFullName.bind(name1);

// name1FullName();


 //creatoin of own bind function for all the functions

Function.prototype.mybind=function()[
  
]