// EX1
      let age = 25;

let name = "alice";
let isStudent = true;

console.log("le nom est :",name ,"l'age est :",age);
if(isStudent == true){
    console.log("student")
} else{
    console.log("not student")
}
//£X2
let x =5;
let y =10;
console.log(x+y);
console.log(x-y);
console.log(x*y);
console.log(x/y);

if (x == y){
    console.log("x est egal a y");
}else 
    if(x < y){
        console.log("x est inferieur a y");


}else 
    if(x > y){console.log("x est superieur a y");}
else 
    if(x === y){console.log("x est egal a y")}
else 
    if(x >= y){console.log("x est superieur ou egal a y")}
else {
    console.log("nothing");
}

//EX3
let agee = 20;
if (agee > 18){
    console.log("majeur");
}else {
     console.log("mineur");
}
for(let i = 0;i<10;i++){
    console.log(i);
}
let fruits =["pomme", "banane", "orange"];
let j=0
while(j<5){
    console.log(fruits[j]);
    j++;
}
//ex4
n1=4;
n2=5;
function addition (n1,n2){
    return(n1+n2);
}
console.log(addition(n1,n2));
let multiply = (n1, n2) => n1 * n2;
console.log(multiply(n1,n2));
//EX5