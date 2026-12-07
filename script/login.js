document.getElementById('btn-login')
.addEventListener('click', function(){
    const mobileNum = document.getElementById('number')
    const contactNum = mobileNum.value
    console.log(contactNum)

    const pinNum = document.getElementById('pinN')
    const pin = pinNum.value
    console.log(pin)

    if(contactNum == 12345678901 && pin == 1234){
        alert("Login success")
        window.location.assign("/hompage.html")
    }

    else{
        alert("Login Failed")
        return
        
    }
})