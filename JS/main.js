$(function () {
  let chk = $("#chk");
  if ($.cookie("popup") !== "none") {
    $(".notice-wrap").fadeIn("fast");
  }
  //   console.log(chk)
  // if(){
  //     ($.cookie("popup")!== "none")
  // }
  $(".closebtn").click(function () {
    // console.log("click")
    if (chk.is(":checked")) {
      console.log(chk.is(":checked"));
      $.cookie("popup", "none", { expires: 3, path: "/" });
    }
    $(".notice-wrap").fadeOut("fast");
  });
});
