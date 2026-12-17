const ID = localStorage.getItem("activeID") || "no active"

if (ID === "no active") {
    localStorage.setItem("activeID", "none")
    location.reload()
}
if (ID === "none" || ID === "no active") {
    if (location.pathname === "/" || location.pathname === "/index.html") {
        
    }
    else {
        location.replace("/")
    }
}
else {
    if (location.pathname === "/" || location.pathname === "/index.html") {
        alert("At home, not supposed to be...")
    }
}

addEventListener("keydown", (event) => {
    if (event.key === "E" && event.altKey == true) {
        localStorage.setItem("activeID", prompt("set ID"))
        location.reload()
    }
})

//setting vars
if (ID !== "none") {
    if (localStorage.getItem(ID) !== null) {
        const UserData = JSON.parse(localStorage.getItem(ID))
    }
    else {
        localStorage.setItem(ID, JSON.stringify([]))
    }
}