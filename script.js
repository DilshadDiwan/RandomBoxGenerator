var btn = document.querySelector("#btn")
var main = document.querySelector("main")

btn.addEventListener("click",function(){
    var div = document.createElement("div")
    var c1 = Math.floor(Math.random()*255)
    var c2 = Math.floor(Math.random()*255)
    var c3 = Math.floor(Math.random()*255)
    div.style.height = "100px"
    div.style.width = "100px"
    div.style.backgroundColor = `RGB(${c1},${c2},${c3})`
    var x = Math.random()*100
    var y = Math.random()*100
    div.style.position = "absolute"
    div.style.left = x+"%"
    div.style.top = y+"%"

    main.append(div)
})