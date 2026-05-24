
const dotenv = require('dotenv');
const Employee = require('./models/employeeModel');
const dbConnection = require('./Config/database');

dotenv.config({ path:'./env'});

// connect to DB
dbConnection();

const employees = [
    {
        firstName: "TareK",
     lastName: "Ali",
        email: "tarek@test.com",
        phone: "01012345678",
        department: "Human Resources",
        position: "Frontend Developer",
        salary: 8000,
        dateOfJoining: new Date("2024-01-15"),
        allowances: 500,
        deductions: 100,
      },
      {
        firstName: "Ahmed",
        lastName: "Hassan",
        email: "ahmed@test.com",
        phone: "01098765432",
        department: "Sales",
        position: "HR Manager",
        salary: 10000,
        dateOfJoining: new Date("2023-10-01"),
        allowances: 700,
        deductions: 200,
      },
      {
        firstName: "Sara",
        lastName: "Ali",
        email: "sara@test.com",
        phone: "01123456789",
        department: "Finance",
        position: "Accountant",
        salary: 9000,
        dateOfJoining: new Date("2024-03-10"),
      },
    ];
        


// Insert data into DB
const insertData = async () => {
  try {
    await Employee.create(employees);
    process.exit();
  } catch (error) {
    console.log(error);
  }
};

// Delete data from DB
const destroyData = async () => {
  try {
    await Employee.deleteMany();
    process.exit();
  } catch (error) {
    console.log(error);
  }
};

// node seed.js -d
if (process.argv[2] === '-i') {
  insertData();
} else if (process.argv[2] === '-d') {
  destroyData();
}




   