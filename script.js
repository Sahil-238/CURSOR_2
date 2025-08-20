window.addEventListener("mousemove",function(details){
    var rect = document.getElementById("rect");
    var val= gsap.utils.mapRange(
        0,
        window.innerWidth,
        100+rect.getBoundingClientRect().width/2,
        window.innerWidth-(100+rect.getBoundingClientRect().width/2),
        details.clientX
    )
    gsap.to("#rect",{
        left : val+"px",
        ease:Power3
    })
})
window.addEventListener("mousemove",function(details){
    var rect = document.getElementById("rect");
    var val= gsap.utils.mapRange(
        0,
        window.innerHeight,
        100+rect.getBoundingClientRect().height/2,
        window.innerHeight-(100+rect.getBoundingClientRect().width/2),
        details.clientY
    )
    gsap.to("#rect",{
        top : val+"px",
        ease:Power3
    })
})