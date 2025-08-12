abstract class Human {
    private id: number;
    constructor(id: number) {
        this.id = id;
    }
    abstract move (): void;
    speak(): void {
        console.log(`Human with ID ${this.id} is speaking.`);
    }
}

