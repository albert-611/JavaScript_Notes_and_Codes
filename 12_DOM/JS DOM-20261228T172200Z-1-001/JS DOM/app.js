const img = document.getElementById("mainImg");

const oldSingle = document.getElementsByClassName("oldImg");
function changeOldSingle (){ // use when its getElementsByClassName
    for(i of oldSingle) i.src = "assets/spiderman_img.png";
};

const old = document.querySelectorAll(".oldImg");
function changeOld (){ 
    old.forEach(element => { // use when its querySelectorAll
        element.src = "assets/spiderman_img.png";
    });
};

const getPTag = document.getElementsByTagName("p");
function changePTags(){
    for (i of getPTag) {
        console.log(i.innerText);
        i.innerText = "abc";
    }
}




