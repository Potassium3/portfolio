
const WORLD = [
// Parallax
  {x:-100,y:-300,w:100,h:300,c:"city",t:"ghost",s:0.2,},
  {x:-160,y:-200,w:100,h:200,c:"city",t:"ghost",s:0.2,},
  {x:-800,y:-100,w:1600,h:1000,c:"city",t:"ghost",s:0.2,},
  {x:-50,y:0,w:100,h:400,c:"city",t:"ghost",s:0.5,},
// 3D outline of ground/outside
  /*{x:-1000,y:0,w:3000,h:1000,c:"earth",t:"solid",r:"",s:0.9,}, // Ground
  {x:-500,y:-400,w:525,h:450,c:"earth",t:"solid",r:"",s:0.9,}, // Left wall
  {x:-500,y:-1000,w:1950,h:650,c:"earth",t:"solid",r:"",s:0.9,}, // Roof
  {x:200,y:-100,w:45,h:25,c:"sign",t:"ghost",r:"",tx:"<div class='arr up'></div>",s:0.9,},
  
  {x:300,y:-50,w:500,h:100,c:"earth",t:"solid",r:"",s:0.9,},
  {x:500,y:-200,w:70,h:25,c:"sign",t:"ghost",r:"",s:0.9,tx:"<div class='arr up'></div> <div class='arr up'></div> Use arrow keys"},
  
  {x:1000,y:-100,w:800,h:150,c:"earth",t:"solid",r:"",o:"off",s:0.9,},
  {x:1000,y:-250,w:95,h:25,c:"sign",t:"ghost",s:0.9,r:"",tx:"<div class='arr right'></div> <div class='arr up'></div> <div class='arr up'></div>"},
  {x:600,y:-150,w:450,h:200,c:"earth",t:"solid",r:"",o:"off",s:0.9,},
  {x:1200,y:-250,w:450,h:250,c:"earth",t:"solid",r:"",o:"off",s:0.9,},
  {x:1600,y:-425,w:1000,h:500,c:"earth",t:"solid",r:"",o:"off",s:0.9,},
  {x:1350,y:-450,w:70,h:25,c:"sign",t:"ghost",s:0.9,r:"",tx:"<div class='arr up'></div> <div class='arr right'></div>"},
  {x:1650,y:-300,w:70,h:25,c:"sign",t:"ghost",s:0.9,r:"",tx:"<div class='arr left'></div> <div class='arr up'></div>"},
  
  {x:1800,y:-440,w:100,h:15,c:"button",t:"solid",r:"door-0",o:"off",s:0.9,},
  {x:1750,y:-600,w:45,h:25,c:"sign",t:"ghost",r:"",s:0.9,tx:"<div class='arr down'></div>"},
  */
// Ground/outside
	{x:-1000,y:0,w:3000,h:1000,c:"earth",t:"solid",r:""}, // Ground
  {x:-500,y:-400,w:525,h:450,c:"earth",t:"solid",r:""}, // Left wall
  {x:-500,y:-1000,w:1950,h:650,c:"earth",t:"solid",r:""}, // Roof
  {x:200,y:-100,w:45,h:25,c:"sign",t:"ghost",r:"",tx:"<div class='arr up'></div>"},
  
  {x:300,y:-50,w:500,h:100,c:"earth",t:"solid",r:""},
  {x:500,y:-200,w:70,h:25,c:"sign",t:"ghost",r:"",tx:"<div class='arr up'></div> <div class='arr up'></div> Use arrow keys"},
  
  {x:1000,y:-100,w:800,h:150,c:"earth",t:"solid",r:"",o:"off",},
  {x:1000,y:-250,w:95,h:25,c:"sign",t:"ghost",r:"",tx:"<div class='arr right'></div> <div class='arr up'></div> <div class='arr up'></div>"},
  {x:600,y:-150,w:450,h:200,c:"earth",t:"solid",r:"",o:"off",},
  {x:1200,y:-250,w:450,h:250,c:"earth",t:"solid",r:"",o:"off",},
  {x:1600,y:-425,w:1000,h:500,c:"earth",t:"solid",r:"",o:"off",},
  {x:1350,y:-450,w:70,h:25,c:"sign",t:"ghost",r:"",tx:"<div class='arr up'></div> <div class='arr right'></div>"},
  {x:1650,y:-300,w:70,h:25,c:"sign",t:"ghost",r:"",tx:"<div class='arr left'></div> <div class='arr up'></div>"},
  
  {x:1800,y:-440,w:100,h:15,c:"button",t:"solid",r:"door-0",o:"off",},
  {x:1750,y:-600,w:45,h:25,c:"sign",t:"ghost",r:"",tx:"<div class='arr down'></div>"},
  
// Parallax
  {x:0,y:50,w:100,h:1000,c:"cityfront",t:"ghost",s:2,},
  {x:50,y:100,w:100,h:1000,c:"cityfront",t:"ghost",s:2,},
  {x:-1000,y:-1000,w:1000,h:2000,c:"cityfront",t:"ghost",s:2,},
  {x:500,y:-1000,w:10,h:2000,c:"cityfront",t:"ghost",s:3,}, // Pole 
  {x:500,y:50,w:100,h:1000,c:"cityfront",t:"ghost",s:2,},
  {x:550,y:100,w:100,h:1000,c:"cityfront",t:"ghost",s:2,},
  {x:1000,y:-1000,w:10,h:2000,c:"cityfront",t:"ghost",s:3,}, // Pole 
]

const SPRW = 20
const SPRH = 60
let scrollx = 0
let scrolly = 0
let spritex = 50
let spritey = -100
let spritevely = 0
let spritevelx = 0
let subjecti = -1
let doublejump = false
let walljumpleft = false
let walljumpright = false
let firstUpPress = false
let firstSidePress = false
let coords = false


let bot = 90
let legRU=0,legRD=0,legLU=0,legLD=0
let neck = 0
let armRU=0, armRD=0, armLU=0, armLD=0
let head = 0


let sinTable = {}
let tau = 2*3.141593
for (let i=0; i<360; i++) {
	sinTable[i] = Math.sin(i/360*tau)
}

function fullscreenSite() {
	document.body.requestFullscreen()
}

function reset() {
	spritex = 50
	spritey = -100
}

function mouse() {
	coords = !coords
}

function clear() {
	let content = document.getElementById("game")
  content.innerHTML = ""
}

function showRect(x, y, w, h, c, m="", o="", tx="") {
	// Coords (0, 0) are in centre
  let content = document.getElementById("game")
  let widr = window.innerWidth / 2
  let heir = window.innerHeight / 2
  if (x >= widr || y >= heir || x+w < -widr || y+h < -heir) {return}
  let tlx = Math.max(0, x+widr)
  let tly = Math.max(0, y+heir)
  let brx = Math.min(widr*2, x+widr+w)
  let bry = Math.min(heir*2, y+heir+h)
  content.innerHTML += `<div class="game block ${c} ${o}" style="
  left: ${tlx}px;
  top: ${tly}px;
  width: ${brx-tlx}px;
  height: ${bry-tly}px;
  ${m}
  ">${tx}</div>`
}

function joint(w, x, y, r) {
	return `<div class="game player joint" style="
  top: ${y}px;
  left: ${x}px;
  width: ${w+2}px;
  height: 3.5px;
  border-radius: 1.75px;
  transform: translate(${-w/2-1}px, -1px) rotate(${r}deg);
  "></div>`
}

function jointFrom(x, y, w, r) {
  let cosA = sin(r+90)
  let sinA = sin(r)
  let centrex = x+cosA*w/2
  let centrey = y+sinA*w/2
  let endx = x+cosA*w
  let endy = y+sinA*w
  let elem = joint(w, centrex, centrey, r)
  return [elem, endx, endy]
}

function headFrom(x, y, r) {
	return `<div class="game player head" style="
  top: ${y}px;
  left: ${x}px;
  width: ${r*2}px;
  height: ${r*2}px;
  border-radius: 100%;
  transform: translate(-${r}px, -${r}px);
  "></div>`
}

function sin(n) {
	let newN = n
  while (newN < 0) {
  	newN += 360
  }
  while (newN >= 360) {
  	newN -= 360
  }
  return sinTable[Math.floor(newN)]
}

function md(i, n, t="s") {
	return t=="s" ? i + (n-i)/2 : n
}

function pivotAnimate() {
	let inner = ""
  
  let jumpingUp = spritevely < 0 && spritevelx === 0
  let jumpingRight = spritevely < 0 && spritevelx > 0
  let jumpingLeft = spritevely < 0 && spritevelx < 0
  
  let fallingDown = spritevely > 0 && spritevelx === 0
  let fallingRight = spritevely > 0 && spritevelx > 0
  let fallingLeft = spritevely > 0 && spritevelx < 0
  
  let still = spritevely === 0 && spritevelx === 0
  let runningRight = spritevely === 0 && spritevelx > 0
  let runningLeft = spritevely === 0 && spritevelx < 0
  
  // Angles go from right side clockwise
  const botLen = 10
  const legRULen=13,legRDLen=10,legLULen=13,legLDLen=10
  const neckLen = 8
  const armRULen = 12,armRDLen = 12,armLULen = 12,armLDLen = 12
  const headLen = 8
  
  neck = spritevelx>0 ? md(neck, 275) : spritevelx<0 ? md(neck, 265) : md(neck, 270)
  head = md(head, 270)
  bot = spritevelx>0 ? md(bot, 95) : spritevelx<0 ? md(bot, 85) : md(bot, 90)
  
  if ((touchy(-1, 0)[0] || touchy(1, 0)[0]) && spritevely > 0) {
  	if (touchy(-1, 0)[0]) { // Sliding down a left wall
      legRU = md(legRU, 120, "s")
      legRD = md(legRD, 120, "s")
      legLU = md(legLU, 100, "s")
      legLD = md(legLD, 240, "s")
      armRU = md(armRU, 60, "s")
      armRD = md(armRD, -20, "s")
      armLU = md(armLU, 60, "s")
      armLD = md(armLD, -20, "s")
      neck = md(neck, 240, "s")
    } else { // Sliding down a right wall
      legRU = md(legRU, 80, "s")
      legRD = md(legRD, -60, "s")
      legLU = md(legLU, 60, "s")
      legLD = md(legLD, 60, "s")
      armRU = md(armRU, 120, "s")
      armRD = md(armRD, 200, "s")
      armLU = md(armLU, 120, "s")
      armLD = md(armLD, 200, "s")
      neck = md(neck, 300, "s")
    }
  } else if (spritevelx > 0 && firstSidePress && spritevely > 0 && !touchy(0, 150)[0]) {
    legRU = legRU-360
    legRD = legRD-360
    legLU = legLU-360
    legLD = legLD-360
    armRU = armRU-360
    neck = neck-360
    bot = bot-360
    head = head-360
    armRD = armRD-360
    armLU = armLU-360
    armLD = armLD-360
    firstSidePress = false
  } else if (spritevelx < 0 && firstSidePress && spritevely > 0 && !touchy(0, 150)[0]) {
    legRU = legRU+360
    legRD = legRD+360
    legLU = legLU+360
    legLD = legLD+360
    armRU = armRU+360
    armRD = armRD+360
    armLU = armLU+360
    armLD = armLD+360
    neck = neck+360
    bot = bot+360
    head = head+360
    firstSidePress = false
  } else {
  	if (touchy(0, 1)[0]) {
    	firstSidePress = true
    }
    if (runningRight) {
      legRU = md(legRU, 90+30*sin(spritex*3), "s")
      legRD = md(legRD, 110+30*sin(spritex*3), "s")
      legLU = md(legLU, 90-30*sin(spritex*3), "s")
      legLD = md(legLD, 110-30*sin(spritex*3), "s")
      armRU = md(armRU, 90-40*sin(spritex*3), "s")
      armRD = md(armRD, 80-40*sin(spritex*3+30), "s")
      armLU = md(armLU, 90+40*sin(spritex*3), "s")
      armLD = md(armLD, 80+40*sin(spritex*3+30), "s")
    } else if (runningLeft) {
      legRU = md(legRU, 90+30*sin(spritex*3), "s")
      legRD = md(legRD, 70+30*sin(spritex*3), "s")
      legLU = md(legLU, 90-30*sin(spritex*3), "s")
      legLD = md(legLD, 70-30*sin(spritex*3), "s")
      armRU = md(armRU, 90-40*sin(spritex*3), "s")
      armRD = md(armRD, 100-40*sin(spritex*3+30), "s")
      armLU = md(armLU, 90+40*sin(spritex*3), "s")
      armLD = md(armLD, 100+40*sin(spritex*3+30), "s")
    } else if (still) {
      legRU = md(legRU, 70, "s")
      legRD = md(legRD, 90, "s")
      legLU = md(legLU, 110, "s")
      legLD = md(legLD, 90, "s")
      armRU = md(armRU, 60, "s")
      armRD = md(armRD, 90, "s")
      armLU = md(armLU, 120, "s")
      armLD = md(armLD, 90, "s")
    } else if (jumpingUp) {
      legRU = md(legRU, 70, "s")
      legRD = md(legRD, 90, "s")
      legLU = md(legLU, 150, "s")
      legLD = md(legLD, 80, "s")
      armRU = md(armRU, 40, "s")
      armRD = md(armRD, 60, "s")
      armLU = md(armLU, 140, "s")
      armLD = md(armLD, 120, "s")
    } else if (fallingDown) {
      legRU = md(legRU, 30, "s")
      legRD = md(legRD, 100, "s")
      legLU = md(legLU, 110, "s")
      legLD = md(legLD, 90, "s")
      armRU = md(armRU, 20, "s")
      armRD = md(armRD, 40, "s")
      armLU = md(armLU, 160, "s")
      armLD = md(armLD, 140, "s")
    } else if (jumpingLeft) {
      legRU = md(legRU, 70, "s")
      legRD = md(legRD, 70, "s")
      legLU = md(legLU, 150, "s")
      legLD = md(legLD, 120, "s")
      armRU = md(armRU, 60, "s")
      armRD = md(armRD, 40, "s")
      armLU = md(armLU, 120, "s")
      armLD = md(armLD, 140, "s")
    } else if (jumpingRight) {
      legRU = md(legRU, 30, "s")
      legRD = md(legRD, 60, "s")
      legLU = md(legLU, 110, "s")
      legLD = md(legLD, 110, "s")
      armRU = md(armRU, 60, "s")
      armRD = md(armRD, 40, "s")
      armLU = md(armLU, 120, "s")
      armLD = md(armLD, 140, "s")
    } else if (fallingLeft) {
      legRU = md(legRU, 70, "s")
      legRD = md(legRD, 70, "s")
      legLU = md(legLU, 150, "s")
      legLD = md(legLD, 120, "s")
      armRU = md(armRU, 20, "s")
      armRD = md(armRD, 40, "s")
      armLU = md(armLU, 160, "s")
      armLD = md(armLD, 140, "s")
    } else if (fallingRight) {
      legRU = md(legRU, 30, "s")
      legRD = md(legRD, 60, "s")
      legLU = md(legLU, 110, "s")
      legLD = md(legLD, 110, "s")
      armRU = md(armRU, 20, "s")
      armRD = md(armRD, 40, "s")
      armLU = md(armLU, 160, "s")
      armLD = md(armLD, 140, "s")
    }
  }
  
  let r
  
  let cePos = {x:SPRW/2, y:SPRH/2}
// Bottom
  r = jointFrom(cePos.x, cePos.y, botLen, bot)
  inner += r[0]
  let botPos = {x:r[1],y:r[2]}

// Right Leg Upper
	r = jointFrom(botPos.x, botPos.y, legRULen, legRU)
  inner += r[0]
  let legRUPos = {x:r[1],y:r[2]}
  
// Right Leg Lower
	r = jointFrom(legRUPos.x, legRUPos.y, legRDLen, legRD)
  inner += r[0]
  let legRDPos = {x:r[1],y:r[2]}
  
// Left Leg Upper
	r = jointFrom(botPos.x, botPos.y, legLULen, legLU)
  inner += r[0]
  let legLUPos = {x:r[1],y:r[2]}
  
// Left Leg Lower
	r = jointFrom(legLUPos.x, legLUPos.y, legLDLen, legLD)
  inner += r[0]
  let legLDPos = {x:r[1],y:r[2]}
  
// Neck
	r = jointFrom(cePos.x, cePos.y, neckLen, neck)
  inner += r[0]
  let neckPos = {x:r[1],y:r[2]}
  
// Right Arm Upper
	r = jointFrom(neckPos.x, neckPos.y, armRULen, armRU)
  inner += r[0]
  let armRUPos = {x:r[1],y:r[2]}
  
// Right Arm Lower
	r = jointFrom(armRUPos.x, armRUPos.y, armRDLen, armRD)
  inner += r[0]
  let armRDPos = {x:r[1],y:r[2]}
  
// Left Arm Upper
	r = jointFrom(neckPos.x, neckPos.y, armLULen, armLU)
  inner += r[0]
  let armLUPos = {x:r[1],y:r[2]}
  
// Left Arm Lower
	r = jointFrom(armLUPos.x, armLUPos.y, armLDLen, armLD)
  inner += r[0]
  let armLDPos = {x:r[1],y:r[2]}
  
// Head
	r = jointFrom(neckPos.x, neckPos.y, headLen, head)
  inner += r[0]
  let headPos = {x:r[1],y:r[2]}
  
  r = headFrom(headPos.x, headPos.y, headLen)
  inner += r
  
  return inner
}

function shadowAnimate() {
	// Shadow
  const shadowDist = 50
  let distToGround = shadowDist
  let distRight = shadowDist
  let distLeft = shadowDist
  for (let i=0; i<shadowDist; i++) {
  	if (touchy(0, i)[0] && distToGround===shadowDist) {
    	distToGround = i
    	break
    }
  }
  for (let i=0; i<shadowDist; i++) {
    if (!touchy(-i, distToGround+1)[0] && distLeft===shadowDist) {
    	distLeft = i
    }
    if (!touchy(i, distToGround+1)[0] && distRight===shadowDist) {
    	distRight = i
    }
  }
  let percentDown = (shadowDist-distToGround)/shadowDist*100
  let percentIn = Math.min(distLeft, distRight)/shadowDist*100
  let shadowSize = Math.min(percentDown, percentIn)
  return `<div class="game player shadow" style="
  transform: translate(${distRight/2-distLeft/2}px,${SPRH+distToGround}px) scale(${shadowSize}%);
  "></div>`
}

function showSprite(x, y) {
	let content = document.getElementById("game")
  let widr = window.innerWidth / 2
  let heir = window.innerHeight / 2
  
  let style = ""
  let inner = ""
  
  // Shadow
  inner += shadowAnimate()
  
  // Figure
  inner += pivotAnimate()
  
  content.innerHTML += `<div class="game player cont" style="
  left: ${x+widr}px;
  top: ${y+heir}px;
  width: ${SPRW}px;
  height: ${SPRH}px;
  ">${inner}</div>`
}

function update() {
	clear()
	for (let block of WORLD) {
    let newblock = Object.assign({}, block) // Copy of block to show
  	if (newblock.on && newblock.o && newblock.o==="on") { // If block changes when on
    	for (let key in newblock.on) {
      	newblock[key] = newblock.on[key]
        // Set properties of newblock according to .on
      }
    }
  	let s = newblock.s ? newblock.s : 1
    let m = newblock.m ? newblock.m : ""
    let o = newblock.o ? newblock.o : "off"
    let tx = newblock.tx ? newblock.tx : ""
    showRect(newblock.x-scrollx*s, newblock.y-scrolly*s, newblock.w, newblock.h, newblock.c, m, o, tx)
  }
  if (coords) {
  	showRect(0, 0, 10, 10, "block")
  }
  showSprite(spritex-scrollx, spritey-scrolly)
}

function touchy(xm=0, ym=0) {
	for (let i=0; i<WORLD.length; i++) {
  	let block = WORLD[i]
  	let newblock = Object.assign({}, block) // Copy of block to show
  	if (newblock.on && newblock.o && newblock.o==="on") { // If block changes when on
    	for (let key in newblock.on) {
      	newblock[key] = newblock.on[key]
        // Set properties of newblock according to .on
      }
    }
  	if (spritex+SPRW+xm >= newblock.x && 
    spritey+SPRH+ym >= newblock.y &&
    spritex+xm < newblock.x+newblock.w &&
    spritey+ym < newblock.y+newblock.h &&
    newblock.t==="solid") {
    	return [true, i]
    }
  }
  return [false, -1]
}

function down(n) {
	for (let i=0; i<Math.abs(n); i++) {
  	spritey += n>0 ? 1 : -1
  	let stopyet = touchy()
  	if (stopyet[0]) {
    	spritey += n>0?-1:1
      return [i, stopyet[1]]
    }
  }
  return [n, -1]
}

function right(n) {
	for (let i=0; i<Math.abs(n); i++) {
    spritex += n>0 ? 1 : -1
  	let stopyet = touchy()
  	if (stopyet[0]) {
    	spritex += n>0?-1:1
      return [i, stopyet[1]]
    }
  }
  return [n, -1]
}

function animate() {
	scrollx += ((spritex+SPRW/2)-scrollx)*0.3 // Scroll
  scrolly += ((spritey+SPRH/2)-scrolly)*0.3
  if (!touchy()[0]) {
  	spritevely += spritevely<0||(!touchy(-1,0)[0]&&!touchy(1,0)[0])?1:0.1 // Gravity
  } else {
  	spritevely = 0
  }
  if (touchy(0, 1)[0]) {
  	spritevelx += spritevelx > 0 ? -1 : spritevelx < 0 ? 1 : 0// Friction
  }
  // Get the new velocities of the sprite and if it is standing on the ground
  let datay = down(spritevely)
  let datax = right(spritevelx)
  subjecti = datay[1]
  spritevelx = datax[0]
  spritevely = datay[0]
  update()

	// Key detection
  if (keystatus["ArrowRight"]) {
  	spritevelx += spritevelx<=5 ? 5 : spritevelx>12 ? 0 : 4
  }
  if (keystatus["ArrowLeft"]) {
  	spritevelx += spritevelx>=-5 ? -5 : spritevelx<-12 ? -0 : -4
  }
  if (keystatus["ArrowUp"]) {
    if (touchy(0, 1)[0]) { // Jumping off ground
      spritevely = -12
    	doublejump = false
      walljumpleft = true
      walljumpright = true
    } else if (!doublejump && firstUpPress) { // Double jumping
    	spritevely = -12
      doublejump = true
    }
    if (touchy(1, 0)[0] && keystatus["ArrowLeft"] && walljumpleft) {
    	spritevely = -12
      spritevelx = -15
      walljumpleft = false
      walljumpright = true
    }
    if (touchy(-1, 0)[0] && keystatus["ArrowRight"] && walljumpright) {
    	spritevely = -12
      spritevelx = 15
      walljumpright = false
     	walljumpleft = true
    }
    if (firstUpPress) {
    	firstUpPress = false
    }
  } else {
  	firstUpPress = true
  }
  
}

let keystatus = {"ArrowRight":false, "ArrowLeft":false, "ArrowUp":false}
document.addEventListener('keydown', (event) => {
	const key = event.key
  if (key !== "ArrowDown") { // When key down
  	keystatus[key] = true
  } else {
    // Set .o to on or off as well as other elements with the same .r
    if (subjecti != -1) {
      // Find index of subject
      let toggle = WORLD[subjecti].o === "on" ? "off" : "on"
      WORLD[subjecti].o = toggle
      for (let otherobj of WORLD) {
        if (otherobj.r === WORLD[subjecti].r && otherobj.r) {
          if (otherobj.o) {
            otherobj.o = toggle
          }
        }
      }
    }
  }
})
document.addEventListener('keyup', (event) => {
	const key = event.key
  keystatus[key] = false // When key up
})

update()
setInterval(animate, 40)
