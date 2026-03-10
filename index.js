let students = []
//const studentData = [
// {
// name:"Aayusa"
// marks:[10,12,21,232]
//}
//{
//  name:"Aayusa"
//marks:[10,12,21,232]
//}
//]

const studentForm = document.getElementById("studentForm")
const studentTableBody = document.getElementById("studentTableBody")

studentForm.addEventListener("click",function(event){
    event.preventDefault()
    let name = document.getElementById("name").value 
    let DSA = Number(document.getElementById("mark1").value)
    let SAD = Number(document.getElementById("mark2").value)
    let Java = Number(document.getElementById("mark3").value)

    let student = {
        name:name,
        marks:[DSA,SAD,Java]
    }
 
    students.push(student)
     //Function Calling
    displayData()
})
   //Function that is being called 
    function displayData(){
        studentTableBody.innerHTML=""
        students.forEach(function(value,index) {
         let row = document.createElement("tr")
         row.innerHTML=`<td>${value.name}</td>
         <td>Total Here..</td>
         <td>Average Here..</td>
         <td>Result Here..</td>
         <td>Del action ..</td>
         `
          studentTableBody.appendChild(row)
        })
    }
    


  