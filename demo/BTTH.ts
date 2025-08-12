class Animal {
    private name: string;
    protected age: number;
    public species: string;
    constructor(name: string, age: number, species: string) {
        this.name = name;
        this.age = age;
        this.species = species;
    }

    speak(): void {
        console.log(`${this.name} phát ra âm thanh.`);
        
    }
    getName(): string {
        return this.name;
    }
    setName(name: string): void {
        this.name = name;
    }
    getAge(): number {
        return this.age;
    }
    setAge(age: number): void {
        this.age = age;
    }

}

class Dog extends Animal {
    public breed: string;
    constructor(name: string, age: number, species: string, breed: string) {
        super(name, age, species);
        this.breed = breed;
    }

    speak(): void {
        console.log(`Gâu gâu!`);
    }
}

class Cat extends Animal {
    public breed: string;
    constructor(name: string, age: number, species: string, breed: string) {
        super(name, age, species);
        this.breed = breed;
    }

    speak(): void {
        console.log(`Meow meow!`);
    }
}

class Rabbit extends Animal {
    public breed: string;
    constructor(name: string, age: number, species: string, breed: string) {
        super(name, age, species);
        this.breed = breed;
    }

    speak(): void {
        console.log(`Squeak!`);
    }
}

let randomAnimal = new Animal("animal", 10, "Mammal");
randomAnimal.speak();
console.log(randomAnimal.getAge());
console.log(randomAnimal.getName());
console.log(randomAnimal.species);

randomAnimal.speak();

let dog = new Dog("Buddy", 5, "Dog", "Golden Retriever");