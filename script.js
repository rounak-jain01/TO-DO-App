let btntodo = document.querySelector("#add-button");
let inpval = document.querySelector("#todo-input");
let dis = document.querySelector("#result");
let id = 1;
let info = JSON.parse(localStorage.getItem("dis")) || [];


btntodo.addEventListener("click", (e) => {
    e.preventDefault();
    if (inpval.value === "") {
        dis.innerHTML = "Please Enter a Value";
        return;
    }
    display(inpval);
    inpval.value = "";

})

// Normal Method
{
    // function deletetodo(id){
    //     let delele = document.getElementById(id)
    //     delele.remove();
    // }

    // function checktodo(id){
    //     let check = document.getElementById(id);
    //     check.children[0].children[1].classList.toggle("completed");

    // }

    // function display(inpval){    
    //     let data = document.createElement("li");
    //     data.setAttribute("class", "todo-item");
    //     data.setAttribute("id", id);
    //     data.innerHTML = `
    //                 <label>
    //                     <input type="checkbox" onclick="checktodo(${id})">
    //                     <span>${inpval.value}</span>
    //                 </label>
    //                 <button onclick="deletetodo(${id})" class="delete-btn">&times;</button>
    //     `
    //     id++
    //     dis.appendChild(data);
    // }

}


// Local Storage Method

function displaytodo() {
    dis.innerHTML = "";
    info.map((item, idx) => {
        let data = document.createElement("li");
        data.className = "todo-item" + (item.completed ? " completed" : "");

        // data.setAttribute("class", "todo-item");
        data.setAttribute("id", id);
        data.innerHTML = `
                    <label>
                <input type="checkbox" ${item.completed ? "checked" : ""}>
                        <span>${item.text}</span>
                    </label>
                    <button class="delete-btn">&times;</button>
        `
        let but = data.getElementsByTagName("button");
        let inpbut = data.getElementsByTagName("input");
        // console.log(but);
        but[0].addEventListener("click", (e) => {
            // e.target.parentNode.remove();
            removeitem(idx)
        })

        inpbut[0].addEventListener("click", (e) => {
            e.target.parentNode.classList.toggle("completed");
            checktodo(idx);
            //  displaytodo();
        })


        id++
        dis.appendChild(data);
    })

}


function checktodo(idx) {
    info[idx].completed = !info[idx].completed;
    localStorage.setItem("dis", JSON.stringify(info));
}



function removeitem(idx) {
    // console.log(idx);
    info.splice(idx, 1);
    localStorage.setItem("dis", JSON.stringify(info));
    displaytodo();
}


function display(inpval) {
    info.push({ text: inpval.value, completed: false })


    localStorage.setItem("dis", JSON.stringify(info));

    displaytodo();


}
displaytodo(); 