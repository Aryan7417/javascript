//logic to fill the tabel

const deletePasswoord=(website)=>{

    let data = localStorage.getItem("passwords")
    let arr = JSON.parse(data)
    arrUbdatae=arr.filter((e)=>{
        return e.website!=website
    })
    localStorage.setItem("passwords", JSON.stringify(arrUbdatae))
    alert(`success fuklly delteed  ${website}'s  password`)
    showPassword()
}


const showPassword = () => {

    let tb = document.querySelector("table")
    let data = localStorage.getItem("passwords")
    if (data == null) {
        tb.innerHTML = "NO DATA TO SHOW"
    }
    else {
        tb.innerHTML=`<tr>
                <th>website</th>
                <th>username</th>
                <th>password</th>
                <th>delete</th>
            </tr>`
        let arr = JSON.parse(data);
        let str = ""
        for (let index = 0; index < arr.length; index++) {
            const element = arr[index];




            str += `<tr>
    <td>${element.website}</td>
    <td> ${element.email}</td>
    <td>${element.password}</td>
    <td><button class="btnsm" onclick = "deletePasswoord ('${element.website}')"> Delete</button></td>
    </tr > `
}
tb.innerHTML = toolbar.innerHTML + str
    } 
    website.value=""
    email.value=""
    password.value=""
    

}
console.log("wokeing")
showPassword()
document.querySelector(".btn").addEventListener('click', (e) => {
    e.preventDefault()
    console.log('clicked....')
    console.log(website.value,email.value, password.value)

    let passwords = localStorage.getItem("passwords")
    console.log(passwords);
    if (passwords == null) {
        let json = []
        json.push({ website:website.value,email: email.value, password: password.value })
        alert("password saved")
        localStorage.setItem("passwords", JSON.stringify(json))
    }
    else {
        let json = JSON.parse(localStorage.getItem("passwords"))
        json.push({ website:website.value,email: email.value, password: password.value })
        alert("password saved")
        localStorage.setItem("passwords", JSON.stringify(json))
    }
    showPassword()
})