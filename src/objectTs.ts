const payment = {
  orderId : "udfoeruioeu",
  paymentId : "30284rjfdsf",
  isStatus : true
}

// typescript behind the scene always infer this
// jab bhi property infer hoti hat typescript me then ham end me semicolon lgate hai 

// {
//   orderid : string;
//   paymentId : string;
//   status : boolean;
// }


// declarig the object types

let user: {
  name: string;
  age : number;
  gender : string;
  isAdult: boolean 
}
 // now create a user object

user = {
   name: "Jisu",
   age : 22,
   gender : "Male",
   isAdult : true
 }

 // alia object of typescript

 type payment = {
  name : string;
  age : number;
  paymentStatus : string[]
 }

const userPayment: payment = {
   name : "Jisu",
   age : 22,
   paymentStatus : ["success", "failed", "pending"]
 }


 type animal = {name : string};
 let smallAnimal: animal = {name : "cat"}

 let bigAnimal = {name : "elephant", size : 45}

 smallAnimal = bigAnimal;
 