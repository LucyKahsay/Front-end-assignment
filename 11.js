function FizzBuzz(){
    for (let i=1;i<=30;i++){
        if(i%3==0){
            console.log("Fizz")
        }
        if(i%5==0){
            console.log("Buzz")
        }
        if(i%3==5 && i%5==0){
            console.log("FizzBuzz")
        
        }
    }
}
FizzBuzz();