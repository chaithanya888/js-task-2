function a(arrow){
    console.log(arrow(10,20));
    
}
a((a,b)=>{
         return a+b
    }
)
// ------------

function c(arrow1){
    console.log(arrow1());
    
}
c(()=> "hello Raju");
// -----------------------


function d(arrow2){
    console.log(arrow2(1));
    
}
d(
    (a)=>{
        if(a%2==0){
            return "Even Number"
        }else{
            return "False"
        }
    }
)
// --------------
function e(arrow3){
    var a=+prompt("Enter an number");
    console.log(arrow3(a))
}
e((a)=>{
    if(a>10){
        return "true"
    }else{
        return"false"
    }
})
// -----------------
function f(arrow4){
    x=prompt("Enter an word")
    y=prompt("Enter an word")
    console.log(arrow4(x,y));
    
}
f((x,y)=>{hub

    if(x.length>y.length){
        return x;
    }else if(x.length<y.length){
        return y;
    }else if(x.length===y.length){
        return "Equal Length."
    }
})