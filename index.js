// class User{
//     constructor(newName, newAge){
//         this.name = newName
//         this.age = newAge
//     }
// }
// let user = new User("Maga", 16) //  {name: 'Maga', age: 16}
// let user2 = new User("Ilez", 20) //  {name: 'Ilez', age: 20}
// console.log(user, user2);

// class Admin extends User{
//     constructor(newName, newAge, isAdmin){
//         super(newName, newAge)
//         this.isAdmin = isAdmin
//     }
// }
// let admin = new Admin("Isma", 26, true)
// console.log(admin);



// class Cars{
//     constructor(newMarka, newYear){
//         this.marka = newMarka
//         this.Year = newYear
//     }
// }
// let cars = new Cars("Granta", 2025)
// console.log(cars);

// class Model extends Cars{
//     constructor(newMarka,newYear, isModel ){
//         super(newMarka, newYear)
//         this.isModel = isModel
//     }
// }
// let model = new Model("Granta", 2026, "FL")
// console.log(model);


// Model Pamat Color  storage
// Brend 

class Phone{
    constructor(newBrend){
        this.Brend = newBrend
        
    }
    getBrend(){
            return `Бренд телефона ${this.Brend}`
        }
}


class Samsung extends Phone{
    constructor(newBrend, isModel, isColor, isStorage){
        super(newBrend)
        this.isModel = isModel
        this.isColor = isColor
        this.isStorage = isStorage
    }
}
let samsung = new Samsung("Samsung", "S26", "Black", "256GB")
console.log(samsung.getBrend());// Бренд телефона Samsung 

console.log(samsung); // {Brend: 'Samsung', isModel: 'S26', isColor: 'Black', isStorage: '256GB'}


class Iphone extends Phone{
    constructor(newBrend, isModel, isColor, isStorage){
        super(newBrend)
        this.isModel = isModel
        this.isColor = isColor
        this.isStorage = isStorage
    }
}
let iphone = new Iphone("Iphone", "14PRO", "White", "512GB")
console.log(iphone.getBrend()); // Бренд телефона Iphone
console.log(iphone); // {Brend: 'Iphone', isModel: '14PRO', isColor: 'White', isStorage: '512GB'}





