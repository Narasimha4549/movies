function openTool(tool){
  document.getElementById("toolModal").style.display="block";
  let c="";
  
  // ===== TEXT TOOLS =====
  if(tool==="wordCounter"){
    c=`<h2>Word Counter</h2>
    <textarea id="text"></textarea>
    <button onclick="wordCounter()">Count</button>
    <p id="r"></p>`;
  }

  if(tool==="charCounter"){
    c=`<h2>Character Counter</h2>
    <textarea id="text"></textarea>
    <button onclick="charCounter()">Count</button>
    <p id="r"></p>`;
  }

  if(tool==="sentenceCounter"){
    c=`<h2>Sentence Counter</h2>
    <textarea id="text"></textarea>
    <button onclick="sentenceCounter()">Count</button>
    <p id="r"></p>`;
  }

  if(tool==="paragraphCounter"){
    c=`<h2>Paragraph Counter</h2>
    <textarea id="text"></textarea>
    <button onclick="paragraphCounter()">Count</button>
    <p id="r"></p>`;
  }

  if(tool==="reverseText"){
    c=`<h2>Reverse Text</h2>
    <textarea id="text"></textarea>
    <button onclick="textReverse()">Reverse</button>
    <p id="r"></p>`;
  }

  if(tool==="uppercase"){
    c=`<h2>Uppercase</h2>
    <textarea id="text"></textarea>
    <button onclick="toUppercase()">Convert</button>
    <p id="r"></p>`;
  }

  if(tool==="lowercase"){
    c=`<h2>Lowercase</h2>
    <textarea id="text"></textarea>
    <button onclick="toLowercase()">Convert</button>
    <p id="r"></p>`;
  }

  if(tool==="capitalize"){
    c=`<h2>Capitalize Text</h2>
    <textarea id="text"></textarea>
    <button onclick="capitalizeText()">Convert</button>
    <p id="r"></p>`;
  }

  if(tool==="removeSpaces"){
    c=`<h2>Remove Extra Spaces</h2>
    <textarea id="text"></textarea>
    <button onclick="removeSpaces()">Convert</button>
    <p id="r"></p>`;
  }

  if(tool==="removeLines"){
    c=`<h2>Remove Line Breaks</h2>
    <textarea id="text"></textarea>
    <button onclick="removeLines()">Convert</button>
    <p id="r"></p>`;
  }

  if(tool==="sortText"){
    c=`<h2>Sort Text</h2>
    <textarea id="text"></textarea>
    <button onclick="sortText()">Sort</button>
    <p id="r"></p>`;
  }

  if(tool==="duplicateLines"){
    c=`<h2>Remove Duplicate Lines</h2>
    <textarea id="text"></textarea>
    <button onclick="duplicateLines()">Remove</button>
    <p id="r"></p>`;
  }

  if(tool==="binaryConverter"){
    c=`<h2>Binary Converter</h2>
    <textarea id="text"></textarea>
    <button onclick="binaryConverter()">Convert</button>
    <p id="r"></p>`;
  }

  if(tool==="base64Encode"){
    c=`<h2>Base64 Encode</h2>
    <textarea id="text"></textarea>
    <button onclick="encodeBase64()">Convert</button>
    <p id="r"></p>`;
  }

  if(tool==="base64Decode"){
    c=`<h2>Base64 Decode</h2>
    <textarea id="text"></textarea>
    <button onclick="decodeBase64()">Convert</button>
    <p id="r"></p>`;
  }

  // ===== CALCULATOR TOOLS =====
  if(tool==="calculator"){
    c=`<h2>Calculator</h2>
    <input type="text" id="calcInput" placeholder="Enter expression">
    <button onclick="calculator()">Compute</button>
    <p id="r"></p>`;
  }

  if(tool==="bmi"){
    c=`<h2>BMI Calculator</h2>
    <input type="number" id="weight" placeholder="Weight (kg)">
    <input type="number" id="height" placeholder="Height (m)">
    <button onclick="bmiCalculator()">Calculate</button>
    <p id="r"></p>`;
  }

  if(tool==="age"){
    c=`<h2>Age Calculator</h2>
    <input type="date" id="dob">
    <button onclick="ageCalculator()">Calculate</button>
    <p id="r"></p>`;
  }

  if(tool==="emi"){
    c=`<h2>EMI Calculator</h2>
    <button onclick="emiCalculator()">Calculate EMI</button>
    <p id="r"></p>`;
  }

  if(tool==="gst"){
    c=`<h2>GST Calculator</h2>
    <button onclick="gstCalculator()">Calculate GST</button>
    <p id="r"></p>`;
  }

  if(tool==="discount"){
    c=`<h2>Discount Calculator</h2>
    <button onclick="discountCalculator()">Calculate Discount</button>
    <p id="r"></p>`;
  }

  if(tool==="percentage"){
    c=`<h2>Percentage Calculator</h2>
    <button onclick="percentageCalculator()">Calculate Percentage</button>
    <p id="r"></p>`;
  }

  if(tool==="loan"){
    c=`<h2>Loan Calculator</h2>
    <button onclick="loanCalculator()">Calculate Interest</button>
    <p id="r"></p>`;
  }

  if(tool==="currency"){
    c=`<h2>Currency Converter</h2>
    <button onclick="currencyConverter()">Convert</button>
    <p id="r"></p>`;
  }

  if(tool==="scientific"){
    c=`<h2>Scientific Calculator</h2>
    <input type="text" id="scInput" placeholder="Enter expression">
    <button onclick="scientificCalculator()">Compute</button>
    <p id="r"></p>`;
  }

  // ===== IMAGE TOOLS =====
  if(tool==="imageResize"){
    c=`<h2>Image Resizer</h2>
    <input type="file" id="img">
    <button onclick="imageResize()">Resize</button>
    <canvas id="can"></canvas>`;
  }

  if(tool==="imageRotate"){
    c=`<h2>Image Rotate</h2>
    <input type="file" id="img">
    <button onclick="imageRotate()">Rotate</button>
    <canvas id="can"></canvas>`;
  }

  if(tool==="jpgToPng"){
    c=`<h2>JPG → PNG</h2>
    <input type="file" id="img">
    <button onclick="jpgToPng()">Convert</button>
    <canvas id="can"></canvas>`;
  }

  if(tool==="pngToJpg"){
    c=`<h2>PNG → JPG</h2>
    <input type="file" id="img">
    <button onclick="pngToJpg()">Convert</button>
    <canvas id="can"></canvas>`;
  }

  if(tool==="grayscale"){
    c=`<h2>Grayscale</h2>
    <input type="file" id="img">
    <button onclick="grayscale()">Apply</button>
    <canvas id="can"></canvas>`;
  }

  if(tool==="imageCrop"){
    c=`<h2>Image Crop</h2>
    <input type="file" id="img">
    <button onclick="imageCrop()">Crop</button>
    <canvas id="can"></canvas>`;
  }

  if(tool==="compress"){
    c=`<h2>Image Compress</h2>
    <input type="file" id="img">
    <button onclick="compress()">Compress</button>
    <canvas id="can"></canvas>`;
  }

  // ===== PDF TOOLS =====
  if(tool==="textToPDF"){
    c=`<h2>Text to PDF</h2>
    <textarea id="pdfText"></textarea>
    <button onclick="textToPDF()">Download PDF</button>`;
  }

  if(tool==="imageToPDF"){
    c=`<h2>Image to PDF</h2>
    <input type="file" id="img">
    <button onclick="imageToPDF()">Download PDF</button>`;
  }

  if(tool==="mergePDF"){
    c=`<h2>Merge PDF</h2>
    <button onclick="mergePDF()">Merge</button>`;
  }

  if(tool==="splitPDF"){
    c=`<h2>Split PDF</h2>
    <button onclick="splitPDF()">Split</button>`;
  }

  document.getElementById("toolContent").innerHTML=c;
}

// ===== Close modal =====
function closeTool(){
  document.getElementById("toolModal").style.display="none";
}

// ===== EXAMPLE TOOL FUNCTIONS =====
// Text Tools
function wordCounter(){ let t=document.getElementById("text").value.trim(); document.getElementById("r").innerText="Words: "+(t? t.split(/\s+/).length:0);}
function charCounter(){ let t=document.getElementById("text").value; document.getElementById("r").innerText="Characters: "+t.length;}
function sentenceCounter(){ let t=document.getElementById("text").value.trim(); let s=t.split(/[.!?]+/).filter(x=>x.trim()); document.getElementById("r").innerText="Sentences: "+s.length;}
function paragraphCounter(){ let t=document.getElementById("text").value.trim(); let p=t.split(/\n+/).filter(x=>x.trim()); document.getElementById("r").innerText="Paragraphs: "+p.length;}
function textReverse(){ let t=document.getElementById("text").value; document.getElementById("r").innerText=t.split('').reverse().join('');}
function toUppercase(){ let t=document.getElementById("text").value; document.getElementById("r").innerText=t.toUpperCase();}
function toLowercase(){ let t=document.getElementById("text").value; document.getElementById("r").innerText=t.toLowerCase();}
function capitalizeText(){ let t=document.getElementById("text").value; document.getElementById("r").innerText=t.split(' ').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ');}
function removeSpaces(){ let t=document.getElementById("text").value; document.getElementById("r").innerText=t.replace(/\s+/g,' ');}
function removeLines(){ let t=document.getElementById("text").value; document.getElementById("r").innerText=t.replace(/(\r\n|\n|\r)/gm," ");}
function sortText(){ let t=document.getElementById("text").value; document.getElementById("r").innerText=t.split('\n').sort().join('\n');}
function duplicateLines(){ let t=document.getElementById("text").value; let u=[...new Set(t.split('\n'))]; document.getElementById("r").innerText=u.join('\n');}
function binaryConverter(){ let t=document.getElementById("text").value; document.getElementById("r").innerText=t.split('').map(c=>c.charCodeAt(0).toString(2)).join(' ');}
function encodeBase64(){ let t=document.getElementById("text").value; document.getElementById("r").innerText=btoa(t);}
function decodeBase64(){ let t=document.getElementById("text").value; try{document.getElementById("r").innerText=atob(t);}catch(e){document.getElementById("r").innerText="Invalid Base64";}}
// ===== CALCULATOR =====
function calculator(){
  let exp = document.getElementById("calcInput").value;
  try{
    document.getElementById("r").innerText = "Result: " + eval(exp);
  }catch{
    document.getElementById("r").innerText = "Invalid Expression";
  }
}

// ===== BMI =====
function bmiCalculator(){
  let w = document.getElementById("weight").value;
  let h = document.getElementById("height").value;
  let bmi = (w/(h*h)).toFixed(2);
  document.getElementById("r").innerText = "BMI: "+bmi;
}

// ===== AGE =====
function ageCalculator(){
  let dob = new Date(document.getElementById("dob").value);
  let today = new Date();
  let age = today.getFullYear() - dob.getFullYear();
  document.getElementById("r").innerText = "Age: "+age+" Years";
}

// ===== EMI =====
function emiCalculator(){
  let p = prompt("Enter Loan Amount");
  let r = prompt("Enter Interest Rate (%) per year")/12/100;
  let n = prompt("Enter Months");

  let emi = (p*r*Math.pow(1+r,n))/(Math.pow(1+r,n)-1);
  document.getElementById("r").innerText="Monthly EMI: ₹"+emi.toFixed(2);
}

// ===== GST =====
function gstCalculator(){
  let amt = prompt("Enter Amount");
  let gst = prompt("Enter GST %");

  let tax = amt*gst/100;
  document.getElementById("r").innerText="GST Amount: ₹"+tax;
}

// ===== DISCOUNT =====
function discountCalculator(){
  let price = prompt("Enter Price");
  let dis = prompt("Enter Discount %");

  let final = price-(price*dis/100);
  document.getElementById("r").innerText="Final Price: ₹"+final;
}

// ===== PERCENTAGE =====
function percentageCalculator(){
  let total = prompt("Enter Total Marks");
  let obtained = prompt("Enter Obtained Marks");

  let per = (obtained/total*100).toFixed(2);
  document.getElementById("r").innerText="Percentage: "+per+"%";
}

// ===== LOAN INTEREST =====
function loanCalculator(){
  let p = prompt("Enter Principal");
  let r = prompt("Enter Rate %");
  let t = prompt("Enter Years");

  let si = (p*r*t)/100;
  document.getElementById("r").innerText="Simple Interest: ₹"+si;
}

// ===== CURRENCY =====
function currencyConverter(){
  let inr = prompt("Enter INR Amount");
  let usd = (inr/83).toFixed(2);
  document.getElementById("r").innerText="USD: $"+usd;
}

// ===== SCIENTIFIC =====
function scientificCalculator(){
  let exp = document.getElementById("scInput").value;
  try{
    document.getElementById("r").innerText = eval(exp);
  }catch{
    document.getElementById("r").innerText="Invalid";
  }
}

// Movies //
// ===== MOVIE PAGE LINKS =====

function goTelegram(){
    window.open("https://t.me/", "_blank");
}

function goTeraBox(){
    window.open("https://www.terabox.com/", "_blank");
}
function openCategories(){
   window.location.href="categories.html";
}
// ===== CATEGORY LINKS =====

function openCategory(type){

if(type==="telugu"){
window.open("https://t.me/", "_blank");
}

else if(type==="tamil"){
window.open("https://t.me/", "_blank");
}

else if(type==="hindi"){
window.open("https://t.me/", "_blank");
}

else if(type==="web"){
window.open("https://t.me/", "_blank");
}

else if(type==="4k"){
window.open("https://terabox.com/", "_blank");
}

}
function openMovie(link){
window.open(link, "_blank");
}

function searchMovie(){
let input = document.getElementById("search").value.toLowerCase();
let cards = document.querySelectorAll(".movie-card");

cards.forEach(card=>{
let title = card.innerText.toLowerCase();

if(title.includes(input))
card.style.display="block";
else
card.style.display="none";
});
}
function openBrowse(){
window.location.href="browse.html";
}