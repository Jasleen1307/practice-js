//QUES1
let num=0
if (num>0){
    console.log(num,"Positive")
} else if (num<0) {
    console.log(num,"Negative")
} else {
    console.log(num,"Zero")
}
//QUES 2
let n=34
if (n%2==0){
    console.log(n,"Even")
} else{
    console.log(n,"Odd")
}
//Ques 3
let age=19
if (age>=18){
    console.log("Eligible to vote")
} else{
    console.log("Not Eligible")
}
//Ques 4
let a=4;
let b=5;
let c=9;
if (a>b && a>c){
    console.log(a,"a is greatest")
} else if (b>a && b>c){
    console.log(b,"b is greatest")
} else{
    console.log(c,"c is greatest")
}
//QUES 5
let year=1996
if(year%4==0){
    console.log(year,"Leap year")
} else{
    console.log(year,"Not a leap year")
}
//QUES 6
let marks=78
if(marks>=90 && marks<=100){
    console.log(marks,"A")
}else if(marks>=75 && marks<=89){
    console.log(marks,"B")
}else if(marks>=50 && marks<=74){
    console.log(marks,"C")
} else {
    console.log(marks,"Fail")
}
//QUES 7
for (let i=1;i<=10;i++){
console.log(i) ;
}
//Ques 8
for (let i=1;i<=50;i++){
    if(i%2!==0){
        continue;
    }
    console.log(i)
}
//Ques 9
for(let i=0;i<=10;i++){
    console.log(5*i);
} 
//Ques 10
let sum=0;
for (let k =1;k<=10;k++){
    sum+=k;
}
console.log("Sum=",sum) 
//Ques 11
let i=10;
while(i>=1){
    console.log(i);
    i--
}
//Ques 13
for(let i=1;i<=10;i++){
    if(i==6){
        break;
    }
    console.log(i)
}
//Ques 14
let arr=[1,2,3,4,5]
let search=3
for(let i=0;i<arr.length;i++){
    if(arr[i]===search){
        console.log("Found")
        break;
    }
}
//Ques 16
for(i=1;i<=5;i++){
    if(i==5){
        continue;
    }
    console.log(i)
}
//Ques 17
for(let i=1;i<=50;i++){
    if(i%3==0){
        continue;
    }
    console.log(i)
}
//Ques 18
let m=[-2,-1,3,7]
for(let i=0;i<m.length;i++){
    if(m[i]<=0) continue;
    console.log(m[i])
}
//Ques 22
for(let i=1;i<=100;i++){
    if(i%3==0){
        console.log("Fizz")
    } if(i%5==0){
        console.log("Buzz")
    } if(i%3==0 && i%5==0){
        console.log("FizzBuzz")
    }
    console.log(i)
}
//Ques 23
let pattern="";
for(let i=1;i<=5;i++){
    pattern+="*";
    console.log(pattern)
}
//Quess 24
for(let i=1;i<=100;i++){
    if(i%7==0){
        console.log("First number divisible by 7",i)
        break
    }
}


