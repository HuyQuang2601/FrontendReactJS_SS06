// Abstract Method	
// Khai báo	Chỉ khai báo tên, không có phần thân (không viết logic).	
// Chỉ có thể khai báo bên trong abstract class hoặc interface.
// Lớp con bắt buộc phải override (triển khai) nếu không cũng phải khai báo lớp đó là abstract.


// Method thông thường
// Có cả khai báo và phần thân (có logic thực hiện).
// Có thể khai báo trong bất kỳ class nào (abstract hoặc thường).
// Lớp con không bắt buộc phải override (trừ khi dùng override bắt buộc).

abstract class Animal {
    // Abstract method: không có thân, bắt buộc lớp con viết lại
    abstract makeSound(): void;

    // Method thông thường: có sẵn logic
    move(): void {
        console.log("Animal is moving...");
    }
}

class Dog extends Animal {
    makeSound(): void {
        console.log("Woof woof!");
    }
}

class Cat extends Animal {
    makeSound(): void {
        console.log("Meow meow!");
    }
}

const dog = new Dog();
dog.makeSound(); // Woof woof!
dog.move();      // Animal is moving...

const cat = new Cat();
cat.makeSound(); // Meow meow!
cat.move();      // Animal is moving...
