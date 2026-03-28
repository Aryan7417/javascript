let taskbar=document.getElementsByClassName("taskbar")[0]
let startmenu =document.getElementsByClassName("startmenu")[0]

console.log("clicked")

taskbar.addEventListener("click",()=>{
    if (startmenu.Style.bottom="24px"){

        startmenu.Style.bottom="-666px"

    }
    else{
        (startmenu.Style.bottom="24px")

    }
})