var ice = document.getElementById("mybutton");
function myICE() {
  var mycon = confirm("DO You Want To Order Ice-Cream?");
  if (mycon) {
    mywindow = window.open("page2.html");
  } else {
    alert("The Request Was Cancelled !");
  }
}
