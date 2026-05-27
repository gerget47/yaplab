function Employee(name, dept, phone, salary) {
    this.name = name;
    this.dept = dept;
    this.phone = phone;
    this.salary = salary;
    this.show = function show() {
        console.log(name, dept, phone, salary);
    }
}

let new_emp = new Employee("Michael", "Human Resources", "24-16-61", "12000");
new_emp.show();