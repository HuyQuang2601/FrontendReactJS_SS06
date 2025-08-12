class Book {
    id: number;
    title: string;
    author: string;
    stock: number;
    status: string;

    constructor(id: number, title: string, author: string, stock: number, status: string) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
}

class Member {
    id: number;
    name: string;
    contact: string;
    lendedBooks: LendedBook[] = [];
    status: string;

    constructor(id: number, name: string, contact: string, status: string) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.status = status;
    }
}

class LendedBook {
    memberId: number;
    bookId: number;
    dueDate: Date;

    constructor(memberId: number, bookId: number, dueDate: Date) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}

class Library {
    books: Book[] = [];
    members: Member[] = [];

    addBook(book: Book): void {
        this.books.push(book);
        console.log(`Đã thêm sách "${book.title}" vào thư viện.`);
    }

    showBooks(): void {
        if (this.books.length === 0) {
            console.log("Thư viện chưa có sách nào.");
        } else {
            console.log("Danh sách sách trong thư viện:");
            this.books.forEach(b => {
                console.log(`ID: ${b.id}, Tiêu đề: ${b.title}, Tác giả: ${b.author}, Số lượng: ${b.stock}, Tình trạng: ${b.status}`);
            });
        }
    }
}

const myLibrary = new Library();

const book1 = new Book(1, "Lập trình JavaScript", "Nguyễn Văn A", 5, "Có sẵn");
const book2 = new Book(2, "TypeScript Cơ Bản", "Trần Thị B", 3, "Có sẵn");
const book3 = new Book(3, "Học ReactJS", "Lê Văn C", 2, "Có sẵn");

myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);

console.log("\n=== Danh sách sách trong thư viện ===");
myLibrary.showBooks();
