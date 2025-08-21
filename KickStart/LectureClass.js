class lecture
{
    #student = [];
    static faculty = 
    {
        name : "Kashif",
        experience:8
    }
    constructor(students)
    {
        this.#student = students;
    }

    getStudents()
    {
        return this.#student;
    }
    static getFaculty()
    {
        return this.faculty;
    }

    addStudent()
    {
        for(let i of arguments)
        {
            this.#student.push(i);
        }    
    }
}

let afternoon = new lecture([{N:"Awaiz",A:18},{N:"Mohsin",A:21},{N:"Riaz",A:22}]);
let evening = new lecture([{N:"Moin",A:33},{N:"Kaleem",A:22},{N:"Aqib",A:25}]);

console.log(lecture.getFaculty());



console.log(afternoon.getStudents());
console.log(evening.getStudents());
console.log(lecture.faculty);

afternoon.addStudent("Awaiz");
afternoon.addStudent("Moin");
afternoon.addStudent("Riaz","Kaleem","Hassan");
console.log(afternoon.getStudents());

//this and arguments cannot be used on Arrow Function

//pass function as a parameter and return it as callback as execution.
//when callback is to be passed first parameter will be error and second parameter will be data.
