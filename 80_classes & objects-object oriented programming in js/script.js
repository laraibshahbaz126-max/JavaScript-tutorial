let obj = {
    a: 1,
    b: "Laraib"
}
console.log(obj)

// let animal = {
//     eats: true
// }
// let rabbit = {
//     jump:true
// }

// rabbit.__proto__ = animal


class Animal{
    constructor(name){
        this.name = name
        console.log("object is created...")
    }
eats(){
    console.log("I am eating")
}
jumps(){
   console.log("I am jumping") 
}

}

class Lion extends Animal{
constructor(name){
    super(name)
        console.log("object is created and he ia a lion...")
    }
eats(){
    super.eats()
    console.log("I am eating and roaring")
}
}





let a = new Animal("Bunny")
console.log(a)
let l = new Lion("Sheru")
console.log(l)



