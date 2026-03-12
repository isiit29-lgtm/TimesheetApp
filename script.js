<script>

let employees = JSON.parse(localStorage.getItem("employees")) || []

function save(){
localStorage.setItem("employees", JSON.stringify(employees))
}

function addEmployee(){

let name = document.getElementById("employeeName").value

if(name=="") return

employees.push({
name:name,
in:"",
out:""
})

document.getElementById("employeeName").value=""

save()
render()

}

function markIn(i){

let time = prompt("Enter In time (example 08:00)")

if(time){
employees[i].in = time
save()
}

render()

}

function markOut(i){

let time = prompt("Enter Out time (example 17:00)")

if(time){
employees[i].out = time
save()
}

render()

}

function render(){

let html=""

employees.forEach((e,i)=>{

html += `
<div class="employee">

<b>${e.name}</b><br>

In: ${e.in || "-"}<br>
Out: ${e.out || "-"}<br>

<button onclick="markIn(${i})">In</button>
<button onclick="markOut(${i})">Out</button>

</div>
`

})

document.getElementById("list").innerHTML = html

}

render()

</script>