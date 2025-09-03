// map and sets
let map1 = new Map();
map1.set("name","Ravi")
map1.set("age","50");
map1.set("contact",true);
console.log(map1.get("1"))
console.log(map1.has("Email"))


// map1.clear();
// console.log(map1)
map1.delete("age");
console.log(map1)

let set1=new Set();
set1.add("aman")
set1.add(6564654564)
set1.add(true)

// console.log(set1.has("aman"))
// console.log(set1.entries("aman"))
console.log(set1.Keys)
// set1.clear()
// set1.delete("aman")
// console.log(set1)
// console.log(set1.size)
// let sayings= new Map()
// sayings.set('dog','woof')
// saying.set('cat','meow')
// sayings.size
// sayings.get('dog')
// sayings.get('fox')
// sayings.has('fox')
// sayings.delete('fox')
// saying.size

// for(let[key, value]of sayings){
//     console.log()
// }

// sets
let mySet = new Set()
mySet.add(1)
for(let [key,value] of sayings){
    console.log(key +'goes'+value)
}