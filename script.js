document.addEventListener("DOMContentLoaded", function(){

    const openBtn = document.getElementById("openBtn");
    const closeBtn = document.getElementById("closerBtn");
    const wrapper = document.querySelector(".wrapper");

    openBtn.addEventListener("click", function(){
        wrapper.classList.add("open");
        openBtn.style.display = "none";
        closeBtn.style.display = "inline-block";
    });

    closeBtn.addEventListener("click", function(){
        wrapper.classList.remove("open");
        openBtn.style.display = "inline-block";
        closeBtn.style.display = "none";
    });

});