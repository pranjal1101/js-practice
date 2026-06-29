let btn = document.getElementById("myButton");

btn.addEventListener("click", () => {
    setTimeout(() => {
        document.querySelector(".div1").innerText="login";
    }, 1000);

    setTimeout(() => {
        document.querySelector(".div2").innerText="new email";
    }, 2000);

    setTimeout(() => {
        document.querySelector(".div3").innerText="meeting in 10 min";
    }, 3000);

    setTimeout(() => {
        document.querySelector(".div4").innerText="new msg";
    }, 4000);
});