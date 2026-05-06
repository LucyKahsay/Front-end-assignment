function findLargest(arr){
    max=arr[0];
    for(i=1;i<=arr.length;i++){
        if(arr[i]>=max){
            max=arr[i];
            
        }
    }
    console.log(max);
}
findLargest([3,17,8,22,5]);