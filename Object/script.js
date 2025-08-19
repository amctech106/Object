/* let obj = {
    name: "AMC", 
    age:  26, 
    role: "librarian", 
    Address : { city: "Karachi",
        Area: "Sindh", 

    location:{
        lag: 107,
        lat: 102,
    },
    
    },
};  */

////Deep Access -----------------------------

///obj.Address.location.lag




////Object Destructuring ---------------------


//let {lag, lat}= obj.Address.location;


///for in Loop -------------------------------


/* let obj = {
    name: "AMC", 
    age:  26, 
    role: "librarian", 
}; 

for (let key in obj){
    console.log(key)
} */

//if you want to access values & Keys  ---------

/* let obj = {
    name: "AMC", 
    age:  26, 
    role: "librarian", 
}; 

for (let key in obj){
    console.log(key ,obj[key]);
}
 */
///--Objcet. keys ----------------------------------
/* let obj = {
    name: "AMC", 
    age:  26, 
    role: "librarian", 
}; 
 

Object.keys(obj); */


///--Objcet. Entries----------------------------------

/* 
let obj = {
    name: "AMC", 
    age:  26, 
    role: "librarian", 
}; 

Object.entries(obj); */


///Copying Object with Spread Operators ---------------


/* let obj = {
    name: "AMC", 
    age:  26, 
    role: "librarian", 
}; 

let obj2 = {...obj};  */


///Copying Nested Object -------------- ---------------

/* let obj = {
    name: "AMC", 
    age:  26, 
    role: "librarian",
    address:{
        city: "khi"
    } 
}; 


let obj2 = JSON.parse(JSON.stringify(obj));
 */

/* const course ={
title : "Javascript", 
duration : "04  Weeks"

}

Object.entries(course).forEach( function (val){
    console.log(val[0]+ ":" + val [1]);

}); */
