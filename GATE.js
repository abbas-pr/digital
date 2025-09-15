var int=document.querySelector(".intit")
var out=document.querySelector(".out")
var tit=document.querySelector(".title")
var AB=document.querySelector(".a")
var B=document.querySelector(".b")
var sub=document.querySelector(".sub")
var on=document.querySelector(".on")
console.log(on.textContent)
sub.addEventListener("click",function(){
    if(int.value=="AND"||int.value=="OR"||int.value=="NOT")
    {
        tit.textContent=int.value
    }
    else{
        alert("WRONG or TYPE IN UPPERCASE")
    }
    if(tit.textContent=="NOT"){
       B.style.display="none"
       if(Number(AB.textContent)==1)
    {
  on.textContent=0
}

else{
    on.textContent=1
}

    }
})
AB.addEventListener("click",function(){
    if(AB.textContent==1)
        {
            AB.textContent=0
        }
        else{
            AB.textContent=1
        }
    
        if(tit.textContent=="AND")
{
    if(Number(AB.textContent)==1&&Number(B.textContent)==1)
    {
      on.textContent=1
    }
    
    else{
         on.textContent=0
    }

}
if(tit.textContent=="OR")
{
    if(Number(AB.textContent)==0&&Number(B.textContent)==0)
    {
      on.textContent=0
    }
    
    else{
         on.textContent=1
    }

}
if(tit.textContent=="NOT")
{
if(Number(AB.textContent)==1)
    {
  on.textContent=0
}

else{
    on.textContent=1
}
}

})
B.addEventListener("click",function(){
    if(B.textContent==1)
        {
            B.textContent=0
        }
        else{
            B.textContent=1
        }
    
if(tit.textContent=="AND")
{
    if(Number(AB.textContent)==1&&Number(B.textContent)==1)
    {
      on.textContent=1
    }
    else{
        on.textContent=0
    }

}
if(tit.textContent=="OR")
{
    if(Number(AB.textContent)==0&&Number(B.textContent)==0)
    {
      on.textContent=0
    }
    
    else{
         on.textContent=1
    }

}

})
