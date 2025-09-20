choice = prompt("1.area of squares\n 2.Area of rectangle\n 3. area of triangle  ")
if (choice == 1) {
    side = prompt("Enter the side:");
    area = Number(side) * Number(side);
    alert("Area of square=" + area)
}
else if (choice == 2) {
    length = prompt("Enter the length : ");
    width = prompt("Enter the width : ");
    area = Number(length) * Number(width);
    alert("Area of rectanlgle= " + area)
}
else if (choice == 3) {
    base = prompt("Enter the base:");
    area = Number(lenth) * Number(width);
    alert("Area of square=" + area)
}
else {
    alert("Enter valid choice")
}
