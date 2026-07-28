$(function(){

    var numItems = $(".navItems").length;
    var itemWidth = 100/numItems;

    $(".navItems").css("width", `${itemWidth}%`)

    var verticalHack =$("#signature").height();
    $("signature").css("line-height", `${verticalHack}px`);
    console.log(verticalHack);
});