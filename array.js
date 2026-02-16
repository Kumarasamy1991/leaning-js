

let arr = [1,2,4,5,6,7,8,10];

let oddval = [];
let evenval = [];
for(let i = 0; i < arr.length; i++){
    if(arr[i] % 2 == 0){
        evenval.unshift(arr[i]);
    }
    else{
        oddval.push(arr[i]);
    }
}
console.log("Even:==>", evenval);
let evenval2 = arr.at(2);
console.log("Odd:--->", evenval2);
console.log("Odd:", oddval);