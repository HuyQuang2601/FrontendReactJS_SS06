var Vehicle = /** @class */ (function () {
    function Vehicle() {
        this.speed = 0;
    }
    Vehicle.prototype.speedUp = function (amount) {
        this.speed += amount;
        console.log("T\u1ED1c \u0111\u1ED9 hi\u1EC7n t\u1EA1i: ".concat(this.speed));
    };
    Vehicle.prototype.slowDown = function (amount) {
        this.speed = Math.max(0, this.speed - amount);
        console.log("T\u1ED1c \u0111\u1ED9 hi\u1EC7n t\u1EA1i: ".concat(this.speed));
    };
    Vehicle.prototype.stop = function () {
        this.speed = 0;
        console.log("T\u1ED1c \u0111\u1ED9 hi\u1EC7n t\u1EA1i: ".concat(this.speed));
    };
    return Vehicle;
}());
var car = new Vehicle();
car.speedUp(50);
car.slowDown(20);
car.stop();
