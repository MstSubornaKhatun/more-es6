const numbers = [4, 8, 2, 3, 5];

// const doubled = []
// for (const num of numbers) {
//     const result = num * 2;
//     doubled.push(result);
// }
// console.log(doubled) // [ 8, 16, 4, 6, 10 ]


// const doubleIt = x => x * 2;
// const doubled = numbers.map(doubleIt);

const doubled = numbers.map(x => x * 2);
console.log(doubled) // [ 8, 16, 4, 6, 10 ]
const fiveTimes = numbers.map(num => num * 5);
console.log(fiveTimes); // [ 20, 40, 10, 15, 25 ]
const squared = numbers.map(num => num * num);
console.log(squared); // [ 16, 64, 4, 9, 25 ]



const friends = ['Zaved', 'Pavel', 'Nobel', 'Kodbel'];
console.log(friends) // [ 'Zaved', 'Pavel', 'Nobel', 'Kodbel' ]



const nameLengths = friends.map(name => name.length);
const firstLetters = friends.map(name => name[0].toLowerCase());
console.log(firstLetters); // [ 'z', 'p', 'n', 'k' ]


const result = numbers.map((num, index) => {
    console.log(num * index)
    return index 
})

console.log(result)

