class User {
    constructor(name) {
        this._name = name;
    }

    // Getter
    get name() {
        return this._name;
    }

    // Setter
    set name(value) {
        if (value.length < 4) {
            console.log("Name is too short.");
            return;
        }

        this._name = value;
    }
}

let user = new User("Laraib");

console.log(user.name);

user.name = "Ali";
console.log(user.name);