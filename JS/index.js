let emotionsButtons = document.querySelectorAll('[class*="emotions"]');
let currentEmotion;
let currentEmotionColour;

// Find the emotion buttons 
for (let i = 0; i < emotionsButtons.length; i++) {
    emotionsButtons[i].addEventListener("mouseover", emotionHover);
    emotionsButtons[i].addEventListener("click", emotionClick);
    emotionsButtons[i].addEventListener("mouseout", emotionLeave);
}


function emotionHover()
{
    if (this.className.length > 1)
    {
        document.body.style.backgroundColor = this.className.split('-')[1];
    }
    else
    {
    document.body.style.backgroundColor = "white"
    }
    
}

function emotionLeave()
{
    let condition = document.body.style.backgroundColor === currentEmotionColour;
    //console.log(document.body.style.backgroundColor, currentEmotionColour, condition );
    if (currentEmotionColour === undefined)
    {  
        document.body.style.backgroundColor = "beige"; 
        document.body.style.backgroundColor
    }
    else if (!condition)
    {
        document.body.style.backgroundColor = currentEmotionColour;
    }
    
    
}


function emotionClick( colour)
{

    //this.style only sees colors written directly in the HTML tag
    
    // This looks at the final processed CSS from the browser
    let computedStyle = window.getComputedStyle(this);
    let currentColor = computedStyle.backgroundColor;

    console.log('Color :>> ', currentColor);
    let defaultColourRGBA = "rgba(107, 105, 105, 0.45)";

    //Resets the colours, so that only one is highlighted
    for (let i = 0; i < emotionsButtons.length; i++) {
        emotionsButtons[i].style.backgroundColor = defaultColourRGBA;
    }
    //compare a RGB with a RGB, by default HTML reads a RGB not a HEX
    if (currentColor === defaultColourRGBA)
    {
        this.style.backgroundColor = "#ebebeb";
    }

    currentEmotion = this.className;
    currentEmotionColour = currentEmotion.split('-')[1];

}

function saveEmotion() {

    
    
    localStorage.setItem("userEmotion", currentEmotion);

    const userFeeling = document.getElementById("userFeeling").value;
    localStorage.setItem("userFeeling", userFeeling);


    const userWish = document.getElementById("userWish").value;
    localStorage.setItem("userWish", userWish);
}



// // gets the name of the colour needed in the name.

// for (let i = 0; i < emotionsButtons.length; i++) {
   
//     let colourName = emotionsButtons[i].className.split('-');

//     if (colourName.length > 1)
//     {
//     emotionsColours[i] = colourName[1];
//     }
//     else
//     {
//     emotionsColours[i] = "white"
//     }
// }
// for (let i = 0; i < emotionsButtons.length; i++)
// {
//    console.log('Colours :>> ', emotionsColours[i]);
// }
