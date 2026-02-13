const myHeading = document.querySelector("h1");
myHeading.textContent = "Hello world!";

document.querySelector("html").addEventListener("click", () => {
  alert("别点我！");
});

const myImage = document.querySelector("img");
myImage.onclick = () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/firefox-logo.png") {
    myImage.setAttribute("src", "images/chrome-logo.png");
  } else {
    myImage.setAttribute("src", "images/firefox-logo.png");
  }
};

function setUserName() {
  const myName = prompt("请输入你的名字：");
  if (!myName) {
    setUserName();
    return;
  }
  localStorage.setItem("name", myName);
  myHeading.textContent = `Mozilla 酷毙了，${myName}`;
}

const myButton = document.querySelector("button");
/*
myButton.onclick = () => {
  setUserName();
};
*/

myButton.onclick = () => {
  let myName = null;
  while (myName === null || myName.trim() === "") {
    myName = prompt("请输入你的名字：");
  }
  localStorage.setItem("name", myName);
  myHeading.textContent = `Mozilla 酷毙了，${myName}`;
};
