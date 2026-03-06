async function summarizeText(){

const text=document.getElementById("inputText").value;

if(text.trim()==""){
alert("Please enter text");
return;
}

document.getElementById("summary").innerText="Generating summary...";

const response=await fetch("/summarize",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({text:text})
});

const data=await response.json();

document.getElementById("summary").innerText=data.summary;

}


function copySummary(){

const text=document.getElementById("summary").innerText;

navigator.clipboard.writeText(text);

alert("Summary copied!");

}


document.getElementById("inputText").addEventListener("input",function(){

let words=this.value.trim().split(/\s+/).length;

if(this.value==""){
words=0
}

document.getElementById("wordCount").innerText="Words: "+words

})



function showSummarizer(){

document.getElementById("summarizerSection").style.display="block"

document.getElementById("historySection").style.display="none"

}



async function showHistory(){

document.getElementById("summarizerSection").style.display="none"

document.getElementById("historySection").style.display="block"

const response=await fetch("/history")

const data=await response.json()

let html=""

data.forEach(item=>{

html+=`
<div class="historyItem">

<h3>Original Text</h3>
<p>${item.text}</p>

<h3>Summary</h3>
<p>${item.summary}</p>

</div>
`

})

document.getElementById("historyList").innerHTML=html

}



async function clearHistory(){

await fetch("/clear_history",{method:"POST"})

document.getElementById("historyList").innerHTML="History cleared."

}