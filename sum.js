const sumNum=(num)=>{
    let sum=0
    while(num>0){
     let rem=num%10;
      sum=sum+rem;
      num=Math.floor(num/10)
    }
    return sum;
}
console.log("Sum of Digit =",sumNum(248))
console.log(sumNum(359))