const $ = s => document.querySelector(s)

fetch("http://localhost:3001/add")
    .then(res => res.json())
    .then(data => {
        console.table(data);
        $("#out").textContent = JSON.stringify(data, null, 2);
    });

// POST data
document.querySelector("#save").onclick = () => {
    const fieldEL = document.querySelector("#field");

    fetch("http://localhost:3001/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            value: fieldEL.value
        })
    })
        .then(res => res.json())
        .then(data => {
            console.log(data);
            fieldEL.value = "";
        });
};
