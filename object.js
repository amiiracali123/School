q1
student ={
    name:"ali",
    age:20,
    major: "computer science",
    grade: "B",
}
console.log(student.name)
console.log(student.age)
console.log(student.major)
console.log(student.grade)

q2
car={
    brand:"Toyota",
    model:"corolla",
    color:"Blue",
    year:2023,
}
console.log(car.brand)
console.log(car.model)

q3  
book ={
    title:"the great gatsby",
    auther:"f. scott fitzgerald",
    pages:180,
    genre:"fiction",
}
console.log(book["title"])
console.log(["auther"])

q4
student={
    name:"ali",
    age:20,
    major:"computer sceince",
    grade:"B",
}
student.age=21,
student.grade="A",
console.log(student);,

q5
customer={
    name:"hodan",
    phone:"612345678",
    city:"mogadisho",
}
customer["city"]="Hargeysa",
console.log(customer),

q6
student={
    name:"amina",
    major:"date sceince",
}
student.nationality="somali",
student["phone number"]=615555555
console.log(student)

q7
student={
    name:"ahmed",
    age:22,
    major:"infuormation technology",
    greet: function() {
        console.log("hello,my name is "+this.name)
    }
}
student.great()

q8
bankAccount={
    holderName:"mohamed",
    balance:2500,
    showBalance: function(){
        console.log(this.holderName)
        console.log(this.blance)
    }
}
bankAccount.showBalance()

q9
product={
    name:"laptop",
    price:750,
    quantity:10,
    calculateTotal: function(){
        return this.price * this.quantity
    }

}
console.log(product.calculateTotal())

q10
emmployee={
    name:"fatime",
    position:"Developer",
    department:"IT",
    salary:900,
}
for(let key in employee){
console.log(key+":"+ employee[key])
}
q11
 studend={
    name:"hassan",
    age:21,
    major:"computer science",
    grade:"A",
}
console.log(object.keys(student))

q12
studend={
    name:"maryam",
    age:20,
    major:"data science",
    grade:"B",
}
console.log(object.values(student))

q13
let produc ={
    name:"phone",
    price: 350,
    category:"electronic",
    stock: 20,
}
console.log(object.entries(product))

q14
student ={
    name: "Ahmed",
    age: 21,
    major: "computer science"
    courses: ["javaScript", "python", "SQL"]
}
console.log(studend.name)
console.log(student.courses)

q15
employee ={
    name: "Hodan",
    position: "data Analyst",
    skills: ["python", "SQY", "Exsel", "power BI" ]

}
console.log(emmployee.name)
console.log(emmployee.skills)

q16
restrunt={
    name: "Hodan restaurant",
    location: "mogadishu",
    menu: ["rice", "pasta", "chicken", "fish"]
}
console.log(restaurant.name)
console.log(restaurant.menu[0])
console.log(restaurant.menu[3])

q17
let student ={
    name:"amina",
    courses: ["statistics", "phthon", "machine learning", "database "]
}
sudent.courses.push("NLP")
student.courses[3] ="SQL"
consele.log(student)

q18
let student ={
    name: "Abdulahi",
    address:{
        city: "Mogadishu",
        district: "Hodan",
        street: "makaar",
    }
}
console.log(student.name)
console.log(student.adress.city)

q19
let customer ={
    name: "khadra",
    account: {
        accountnumber: "ACC5001",
        accountnumper: "savings",
        balance: 3200,
    }
}
console.log(customer.name);
concole.log(customer.account.balance)

q20
let employee ={
    name: "Hassan",
    position: "IT manager",
    contact: {
        phone: "0611122334",
        email: "hassan@company.com",
    }
}
emmployee.contact.phone="0611199889"
console.log(emmployee.contact)

q21
let studend ={
    name: "Mohamed",
    studentId: "s001",
    courses: ["javaScript", "database", "networking"],
    address:{
        city: "Mogadishu",
        district: "Wadajir",
    }  
}
console.log(student.name)
concole.log(sudent.courses(1))
console.log(student.address.city)

q22
let product ={
    name:"labtop",
    price: 900,
    features: ["8GB RAM", "256GB SSD", "CORE I5"], 
    SUPPLIER:{
        name: "SomTech",
        country: "somali",
    }
}
console.log(product.name)
concole.log(product.features)
concole.log(product.supplier.name);

q23
function student1 (name, age, major) {
    this.name = name,
    this. age = age;
    this.major = major;
}
let student1 = new student("Ali", 20, "computer Science");
let student2 = new student("Amina", 22, "Data science")
console.log(student1)
concele.log(student2)

q24
class car1 {
 constructor(brand, year){
    this.brand = brand;
    this. year = year
 }
showInfo(){
    cpnsole.log(this.brand + " " + this.year)
}
}
let car1 = new car("Toyota", 2022)
let car2 = new car("BMW", 2024)
car1.showInfo()
car2.showInfo()


