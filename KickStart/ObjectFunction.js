let student = {
    firstName:"User",
    lastName:"Demo",
    getFullName:function()
    {
        return (this.firstName + this.lastName);
    }
}

console.log(student.getFullName());