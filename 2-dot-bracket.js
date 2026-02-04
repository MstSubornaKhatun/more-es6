
const student = {
    name: 'Rafid',
    1: 50,
//    home-address: 'kochu khet',
   'home-address': 'kochu khet',
    marks: 90
}

// dot notation
const studentName = student.name;
console.log(studentName) //Rafid
// bracket notation
const studentName2 = student['name']
console.log(studentName2) // Rafid

// console.log(student.1) //SyntaxError: missing ) after argument list
const studentOne = student['1']
console.log(studentOne) // 50

// console.log(student.home-address) //ReferenceError: address is not defined

console.log(student['home-address']) // kochu khet

for (const key in student){
    const value = student[key]
}

const propName = 'marks'
console.log(student[propName])
