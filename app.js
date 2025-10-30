var fNameInput = document.getElementById("fNameInput");
var lNameInput = document.getElementById("lNameInput");
var rollInput = document.getElementById("rollInput");
var courseSelect = document.getElementById("courseSelect");
var imgInput = document.getElementById("imageInput");
var getBtn = document.getElementById("getBtn");
var form = document.getElementById("form");
var card = document.getElementById("card");

var courseH = document.getElementById("courseH")
var rollH = document.getElementById("rollH");
var nameH = document.getElementById("nameH");
var img = document.getElementById("img");
getBtn.addEventListener("click",(e)=>{
    e.preventDefault()
    if(fNameInput.value != "" && lNameInput.value != "" && rollInput.value != "" && courseSelect.value != "" && imgInput.value != ""){
        var fname = fNameInput.value;
        var lName = lNameInput.value;
        var rollNum = rollInput.value;
        var course = courseSelect.value;
        var profileImg = imgInput.files[0];
        var profileImgURL = URL.createObjectURL(profileImg);
        form.style.display = "none";
        courseH.innerText = course;
        nameH.innerText = `${fname} ${lName}`;
        rollH.innerText = rollNum ;
        img.src = profileImgURL;
        card.style.display = "block";
    }
    else{
        alert("plz fill the required fields")
    }
})