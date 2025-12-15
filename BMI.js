function calculateBMI(){
    let weightint=prompt("Enter your weight in kilograms:");
    let heightint=prompt("Enter your height in cm:");

    let weight=parseFloat(weightint);
    let height=parseFloat(heightint)/100;   
    let bmi=weight/(height*height);

    if(bmi<18.5){
        document.getElementById("result").innerHTML="You are underweight. Your BMI is: " + bmi.toFixed(2);
        return;
    }
    else if(bmi>=18.5 && bmi<24.9){
        document.getElementById("result").innerHTML="You have a normal weight. Your BMI is: " + bmi.toFixed(2);
        return;
    }
    else if(bmi>=25 && bmi<29.9){
        document.getElementById("result").innerHTML="You are overweight. Your BMI is: " + bmi.toFixed(2);
        return;
    }
    else if(bmi>=30){
        document.getElementById("result").innerHTML="You are obese. Your BMI is: " + bmi.toFixed(2);
        return;
    }
      
    else{
        document.getElementById("result").innerHTML="An unexpected error occurred.";
        return;
    }

}