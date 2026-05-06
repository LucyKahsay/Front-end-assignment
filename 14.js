function countVowels(text){
    let count=0;
    const vowels= "aeiouAEIOU";
    for(i=0; i <text.length; i++){
        if(vowels.includes(text[i])){
            count=count+1;
        }
    }
    console.log(count);
}

countVowels("Javascript");