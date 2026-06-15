function showPage(id){

document
.querySelectorAll(".page")
.forEach(page=>{

page.classList.remove("active");

});

document
.getElementById(id)
.classList.add("active");

}

let messages=
JSON.parse(
localStorage.getItem("guestbook")
) || [];

function renderMessages(){

const box=
document.getElementById("messages");

if(!box) return;

box.innerHTML="";

messages.forEach(item=>{

box.innerHTML+=`

<div style="
background:#fff5f8;
padding:15px;
margin-top:15px;
border-radius:15px;
">

<b>${item.name}</b>

<p>${item.message}</p>

</div>

`;

});

}

function addMessage(){

const name=
document.getElementById("name").value;

const message=
document.getElementById("message").value;

if(!name || !message){

alert("Nhập đầy đủ nhé!");

return;

}

messages.push({
name,
message
});

localStorage.setItem(
"guestbook",
JSON.stringify(messages)
);

renderMessages();

document.getElementById("name").value="";
document.getElementById("message").value="";

}

renderMessages();