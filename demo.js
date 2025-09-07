const but = document.getElementById("addTaskBtn");

but.addEventListener("click", () => {
    const element = document.getElementById("taskList");

    // naya li banaya
    const newele = document.createElement("li");
    newele.innerHTML = document.getElementById("taskInput").value;

    // delete button banaya
    const b1 = document.createElement("button");
    b1.innerHTML = "DELETE";
    b1.classList.add("delete-btn"); // css style ke liye

    // button ko li ke andar dala
    newele.append(b1);

    // li ko ul ke andar dala
    element.append(newele);

    // input clear kar diya
    document.getElementById("taskInput").value = "";

    // delete button ka kaam
    b1.addEventListener("click", () => {
        newele.remove();
    });
});
