let OCTAVES = 5
let BLACKS = [1, 2, 4, 5, 6]

for (let i=0; i<OCTAVES; i++) {
	document.getElementById("piano-0").innerHTML += 
  "<div id='octave-"+i+"' class='octave'></div>"
  let k = 0
  for (let j=0; j<7; j++) {
    if (BLACKS.includes(j)) { // If the white key gets a flat
      document.getElementById("octave-"+i).innerHTML +=
      "<div id='key-"+i+"-"+(k+1)+"' class='white normal' onclick='select("+i+", "+(k+1)+")'></div>"
    	document.getElementById("key-"+i+"-"+(k+1)).innerHTML +=
    	"<div id='key-"+i+"-"+(k)+"' class='black normal' onclick='select("+i+", "+(k)+")'></div>"
      k+=2
    } else {
      document.getElementById("octave-"+i).innerHTML +=
      "<div id='key-"+i+"-"+(k)+"' class='white normal' onclick='select("+i+", "+(k)+")'></div>"
      k++
    }
  }
}

function select(oct, not) {
  if (document.querySelectorAll(".select")) {
    document.querySelectorAll(".select").forEach((elem) => {
      elem.classList.replace("select", "normal")
    })
  }
	let key = document.getElementById("key-"+oct+"-"+not)
	key.classList.replace("normal", "select")
}

function normalAll() {
  for (let oct=0; oct<OCTAVES; oct++) {
    for (let not=0; not<12; not++) {
      let key = document.getElementById("key-"+oct+"-"+not)
      key.classList.replace("select", "normal")
    }
  }
}

function selectScale(oct, not, type="maj") {
	let SCALECONST = 
  type==="maj" ? [0, 2, 4, 5, 7, 9, 11, 12] : 
  type==="nat" ? [0, 2, 3, 5, 7, 8, 10, 12] :
  type==="har" ? [0, 2, 3, 5, 7, 8, 11, 12] :
  type==="mel" ? [0, 2, 3, 5, 7, 9, 11, 12] :
  type==="dim" ? [0, 3, 6, 9, 12] :
  type==="who" || 
  type==="ton" ? [0, 2, 4, 6, 8, 10, 12] :
  type==="chr" ? [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] : [0]
	let start = oct*12+not
  for (let addition of SCALECONST) {
  	newIndex = start+addition
    select(Math.floor(newIndex/12), newIndex%12)
  }
}

function click(n) {
	console.log(" was clicked")
}

setInterval(function () {
  if (document.getElementById("input-0").value !== "") {
  	normalAll()
  	selectScale(1, 
    	parseInt(document.getElementById("input-0").value),
      document.getElementById("input-1").value.substr(0, 3))
  }
}, 50)
