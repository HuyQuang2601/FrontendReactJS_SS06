var Book = /** @class */ (function () {
    function Book(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
    return Book;
}());
var Member = /** @class */ (function () {
    function Member(id, name, contact, status) {
        this.lendedBooks = [];
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.status = status;
    }
    return Member;
}());
var LendedBook = /** @class */ (function () {
    function LendedBook(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
    return LendedBook;
}());
var Library = /** @class */ (function () {
    function Library() {
        this.books = [];
        this.members = [];
    }
    Library.prototype.addBook = function (book) {
        this.books.push(book);
        console.log("\u0110\u00E3 th\u00EAm s\u00E1ch \"".concat(book.title, "\" v\u00E0o th\u01B0 vi\u1EC7n."));
    };
    Library.prototype.showBooks = function () {
        if (this.books.length === 0) {
            console.log("Thư viện chưa có sách nào.");
        }
        else {
            console.log("Danh sách sách trong thư viện:");
            this.books.forEach(function (b) {
                console.log("ID: ".concat(b.id, ", Ti\u00EAu \u0111\u1EC1: ").concat(b.title, ", T\u00E1c gi\u1EA3: ").concat(b.author, ", S\u1ED1 l\u01B0\u1EE3ng: ").concat(b.stock, ", T\u00ECnh tr\u1EA1ng: ").concat(b.status));
            });
        }
    };
    return Library;
}());
var myLibrary = new Library();
var book1 = new Book(1, "Lập trình JavaScript", "Nguyễn Văn A", 5, "Có sẵn");
var book2 = new Book(2, "TypeScript Cơ Bản", "Trần Thị B", 3, "Có sẵn");
var book3 = new Book(3, "Học ReactJS", "Lê Văn C", 2, "Có sẵn");
myLibrary.addBook(book1);
myLibrary.addBook(book2);
myLibrary.addBook(book3);
console.log("\n=== Danh sách sách trong thư viện ===");
myLibrary.showBooks();
