

// const products = [{
//     name:"kumar",
//     role:"UI",
//     age:34
// },
// {
//     name:"Raja",
//     role:"React",
//     age:32
// },
// {
//     name:"Ravi",
//     role:"React",
//     age:12
// },
// {
//     name:"Arun",
//     role:"UI/UX",
//     age:42
// },
// ]

// const objwe = products.filter((filData) => filData.age > 32)

// const newArray = products?.map((product) => {
//     if(product?.age > 32) {
//         return product
//     } else return;
// })
// console.log(newArray)
// console.log(objwe)


// console.log("Hello JavaScript");
// alert("JS is running");


const products = [{
    name:"kumar",
    role:"UI",
    age:34
},
{
    name:"Raja",
    role:"React",
    age:32
},
{
    name:"Ravi",
    role:"React",
    age:12
},
{
    name:"Arun",
    role:"UI/UX",
    age:42
},
]

const newArray = products.map((pro) => {
   return pro;
})
console.log(newArray)



// const objs = products.filter((pro) => pro.role === "React");

// console.log(objs);