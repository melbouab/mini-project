const modal = document.getElementById("modal");
const modalShow = document.getElementById("show-modal");
const modalClose = document.getElementById("close-modal");
const bookmarkForm = document.getElementById("bookmark-form");
const websiteNameEl = document.getElementById("website-name");
const websiteUrlEl = document.getElementById("website-url");
const bookmarksContainer = document.getElementById("bookmarks-container");

let bookmarks = [];

// Show Modal, Focus on Input
function showModal() {
  modal.classList.add("show-modal");
  websiteNameEl.focus();
}
// showModal()

modalShow.addEventListener("click", showModal);
modalClose.addEventListener('click',()=>modal.classList.remove("show-modal"))
// window.addEventListener('click',function(e){
// e.target?
// })
const regex= /[a-zA-Z]+/
(?=)
const t="A"
if (t.match(regex)){
console.log("kjghj")
}else{
   console.log("ahmed ") 
}