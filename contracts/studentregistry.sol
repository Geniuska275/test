// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract StudentRegistry {

    // Struct definition
    struct Student {
        string name;
        uint age;
        bool present;
    }

    // State variable: array to store all students
    Student[] public students;

    // Events
    event StudentAdded(uint indexed studentId, string name, uint age);
    event AttendanceUpdated(uint indexed studentId, bool present);

    // Function to add a new student
    function addStudent(string memory _name, uint _age) public {
        students.push(Student({
            name: _name,
            age: _age,
            present: false
        }));

        emit StudentAdded(students.length - 1, _name, _age);
    }

    // Function to update attendance for an existing student
    function updateAttendance(uint _studentId, bool _present) public {
        require(_studentId < students.length, "Student does not exist");

        students[_studentId].present = _present;

        emit AttendanceUpdated(_studentId, _present);
    }

    // Optional: Get total number of students
    function getTotalStudents() public view returns (uint) {
        return students.length;
    }
}
