class Student {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    setName(newName) {
        this.name = newName;
    }
}
let allStudents = [];
class Classroom {
    constructor() {
        this.students = [];
    }
    showStudents() {
        if (this.students.length === 0) {
            console.log("Không có học sinh nào trong lớp.");
        }
        else {
            console.log("Danh sách học sinh:");
            this.students.forEach(s => {
                console.log(`ID: ${s.getId()} - Name: ${s.getName()}`);
            });
        }
    }
    addStudent(student) {
        this.students.push(student);
    }
    filterStudent(id) {
        return this.students.filter(s => s.getId() === id);
    }
    addStudentInClass(id) {
        const index = allStudents.findIndex(s => s.getId() === id);
        if (index !== -1) {
            this.students.push(allStudents[index]);
            allStudents.splice(index, 1);
        }
        else {
            console.log(`Không tìm thấy học sinh có ID ${id} trong mảng allStudents.`);
        }
    }
    removeStudent(id) {
        const index = this.students.findIndex(s => s.getId() === id);
        if (index !== -1) {
            const removedStudent = this.students.splice(index, 1)[0];
            allStudents.push(removedStudent);
            console.log(`Đã xóa học sinh ID ${id} khỏi lớp.`);
        }
        else {
            console.log(`Không tìm thấy học sinh có ID ${id} trong lớp.`);
        }
    }
    editStudent(id, newName) {
        const student = this.students.find(s => s.getId() === id);
        if (student) {
            student.setName(newName);
            console.log(`Đã cập nhật tên học sinh ID ${id} thành "${newName}".`);
        }
        else {
            console.log(`Không tìm thấy học sinh có ID ${id} trong lớp.`);
        }
    }
}
allStudents.push(new Student(1, "An"), new Student(2, "Bình"), new Student(3, "Châu"), new Student(4, "Dũng"), new Student(5, "Hà"), new Student(6, "Khánh"));
const classA = new Classroom();
const classB = new Classroom();
classA.addStudentInClass(1);
classA.addStudentInClass(2);
classA.addStudentInClass(3);
classB.addStudentInClass(4);
classB.addStudentInClass(5);
classB.addStudentInClass(6);
console.log("=== Lớp A ban đầu ===");
classA.showStudents();
console.log("\n=== Lớp B ban đầu ===");
classB.showStudents();
console.log("\n>>> Xóa học sinh ID 2 khỏi lớp A");
classA.removeStudent(2);
console.log("\n=== Lớp A sau khi xóa ===");
classA.showStudents();
console.log("\n>>> Sửa tên học sinh ID 1 trong lớp A thành 'Anh'");
classA.editStudent(1, "Anh");
console.log("\n=== Lớp A sau khi sửa ===");
classA.showStudents();
