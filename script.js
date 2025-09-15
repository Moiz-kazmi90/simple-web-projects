var istatus = document.querySelector("h5")

var addfriend = document.querySelector("#add")
// var removefriend=document.querySelector("#remove")
var check = 0
addfriend.addEventListener("click", function () {
    if (check == 0) {

        istatus.innerHTML = "Friends"
        istatus.style.color = "green"
        addfriend.innerHTML="Aemove friend"
        check = 1
    } else {
        istatus.innerHTML = "stranger"
        istatus.style.color = "red"
        addfriend.innerHTML="Add friend"
        check = 0
    }

})