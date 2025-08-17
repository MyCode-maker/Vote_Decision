const myText = document.getElementById('myText');
const myButton = document.getElementById('mySubmit');
const result = document.getElementById('p1');
let age;
myButton.onclick = function(){
    
    age = myText.value ;
    age = Number(age)
    if(age>= 200){
    result.textContent = "Proof?"
    }
    else if(age>= 80){
    result.textContent = "you are senior citizen and cannot vote"
    }
    else if(age>=18){
    result.textContent = "you can vote"
    
}
    else if(age==0){
        result.textContent = "you are not born yet"
    
    }
    else{
    result.textContent = ('you cannot vote')
    }

}

