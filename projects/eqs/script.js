// NEXT: update expression() to cope with rational()
function hcf(x, y) {
  let a = parseInt(x), b = parseInt(y)
  if (a.type != "Number" || b.type != "Num") {
  	return 1
  }
  return b === 0 ? a : hcf(b, a % b)
}

function bracketIntactSplit(st, ch) {
	
}
/*
class Rational {
  constructor(text) {
  console.log("TEXT: "+text)
    if (text.includes("/")) {
      let split = text.split("/")
      this.num = parseInt(split[0])
      this.denom = parseInt(split[1])
      this.simplify()
    } else {
      this.num = parseInt(text)
      this.denom = 1
      this.simplify()
    }
  }
  simplify() {
    let factor = hcf(this.num, this.denom)
    this.num = parseInt(this.num / factor)
    this.denom = parseInt(this.denom / factor)

    if (this.denom == 1) {
      this.show = `${this.num}`
    } else {
      this.show = `${this.num}/${this.denom}`
    }
    this.value = this.num / this.denom
  }
  add(that) {
    let newDenom = this.denom * that.denom
    let newNum = this.num * that.denom

    newNum += that.num * this.denom
    this.num = newNum
    this.denom = newDenom

    this.simplify()
  }
  multiply(that) {
    this.num = this.num * that.num
    this.denom = this.denom * that.denom
    // Typical fraction multiplication
    this.simplify()
  }
  divide(that) {
    this.num = this.num * that.denom
    this.denom = this.denom * that.num
    // Fraction division
    this.simplify()
  }
}
*/
class Term {
  constructor(text) {
    this.text = text
    this.l = null
    this.r = null
    this.show = "hi"
    // Define l and r
   	let parts
    if (this.text.includes("x")) {
    	parts = this.text.split("x")
    } else {
    	parts = [this.text, "0"]
    }
    if (parts[0] == "-") {
    	parts[0] = "-1"
    } else if (parts[0] == "") {
    	parts[0] = "1"
    }
    if (parts[1] == "") {
    	parts[1] = "1"
    }
    this.l = parts[0], this.r = parts[1]
    this.updateShow()
  }
  updateShow() {
    // Define how term is shown
    this.show =
      this.l == 1
        ? this.r == 0 // l == 1
          ? "1" //1
          : this.r == 1
            ? "&#119909;" //x
            : "&#119909;<sup>" + this.r + "</sup>" //x2
        : this.l == -1
          ? this.r == 0 // l == -1
            ? this.l //-1
            : this.r == 1
              ? "-&#119909;" //-x
              : "-&#119909;<sup>" + this.r + "</sup>" //-1x2
          : this.l == 0 // l == 0
            ? "0" //0
            : this.r == 0 // l == other
              ? this.l //3
              : this.r == 1
                ? this.l + "&#119909;" //3x
                : this.l + "&#119909;<sup>" + this.r + "</sup>" //3x2
  }
  negative() {
    let newT = new Term("0")
    newT.l = -this.l
    newT.r = this.r
    newT.updateShow()
    return newT
  }
}

class Expression {
  constructor(text) {
    this.text = text
    this.terms = []
    this.show = ""
    this.text = this.text.replaceAll("-", "+-")
    if (this.text[0] == "+") {
      this.text = this.text.slice(1)
    }
    this.terms = []
    for (let termText of this.text.split("+")) {
      let term = new Term(termText)
      this.terms.push(term)
      this.show += "+" + term.show
    }

    this.show = this.show.slice(1)
    this.show = this.show.replaceAll("+-", "-")
  }
  updateFromTerms() {
    this.show = ""
    for (let term of this.terms) {
      this.show += "+" + term.show
    }
    this.show = this.show.slice(1)
    this.show = this.show.replaceAll("+-", "-")
  }
  combineLikeTerms() {
    let termGroups = []
    let termRs = []
    for (let term of this.terms) {
      if (termRs.includes(term.r)) {
        termGroups[termRs.indexOf(term.r)].push(term)
      } else {
        termGroups.push([term])
        termRs.push(term.r)
      }
    }
    this.terms = []
    for (let termR of termRs) {
      let termGroup = termGroups[termRs.indexOf(termR)]
      let runningTotal = "0"
      for (let term of termGroup) {
        runningTotal+=term.l
      }
      let term = new Term("")
      term.l = runningTotal
      term.r = termR
      term.updateShow()
      this.terms.push(term)
    }
    this.updateFromTerms()
  }
  addTerm(term) {
    this.terms.push(term)
    this.updateFromTerms()
  }
  removeZeros() {
    if (this.terms.length != 1) {
      let newTerms = []
      for (let term of this.terms) {
        if (term.l.value != "0") {
          newTerms.push(term)
        }
      }
      this.terms = newTerms
      this.updateFromTerms()
    }
  }
  multiplyAllTerms(m) {
    let newTerms = []
    for (let term of this.terms) {
      let newTerm = term
      newTerm.l *= m
      newTerm.updateShow()
      newTerms.push(newTerm)
    }
    this.terms = newTerms
    this.updateFromTerms()
  }
  type() {
    let m = 0
    for (let term of this.terms) {
      if (term.r > m) {
        m = term.r
      }
    }
    return m
  }
}

function solve(equation) {
  let split = equation.split("=")
  let a = new Expression(split[0])
  let b = new Expression(split[1])
  let steps = []
  steps.push(["", a.show + "=" + b.show]) // Show initial equation
  let terms = a.terms.length + b.terms.length
  a.combineLikeTerms()
  b.combineLikeTerms()
  if (a.terms.length + b.terms.length < terms) {
    steps.push(["Combine like terms", a.show + "=" + b.show])
  }

  let method = ""
  let eqType = Math.max(a.type(), b.type())
  method = eqType == 1 ? "L1 R0 DL1" : eqType == 2 ? "L0 L1 L2" : ""
  document.getElementById("type").innerText =
    eqType == 1 ? "Linear" : eqType == 2 ? "Quadratic" : ""
  for (let command of method.split(" ")) {
    let newA = a
    let newB = b
    if (command[0] == "L") {
      for (let term of b.terms) {
        if (term.r == command[1]) {
          let negativeTerm = term.negative()
          negativeTerm.updateShow() // Create negative version
          newA.addTerm(negativeTerm)
          newB.addTerm(negativeTerm)
          newA.combineLikeTerms()
          newB.combineLikeTerms()
          newA.removeZeros()
          newB.removeZeros()
          steps.push(["Add " + negativeTerm.show, newA.show + "=" + newB.show])
          break
        }
      }
    } else if (command[0] == "R") {
      for (let term of a.terms) {
        if (term.r == command[1]) {
          let negativeTerm = term.negative()
          negativeTerm.updateShow() // Create negative version
          newA.addTerm(negativeTerm)
          newB.addTerm(negativeTerm)
          newA.combineLikeTerms()
          newB.combineLikeTerms()
          newA.removeZeros()
          newB.removeZeros()
          steps.push(["Add " + negativeTerm.show, newA.show + "=" + newB.show])
          break
        }
      }
    } else if (command[0] == "D") {
      let divisor = 1
      if (command[1] == "L") {
        for (let term of a.terms) {
          if (term.r == command[2]) {
            divisor = term.l
            break
          }
        }
      } else if (command[1] == "R") {
        for (let term of b.terms) {
          if (term.r == command[2]) {
            divisor = term.l
            break
          }
        }
      }
      let multiplier = 1/divisor
      a.multiplyAllTerms(multiplier)
      b.multiplyAllTerms(multiplier)
      steps.push([
        "Multiply by " + multiplier,
        newA.show + "=" + newB.show,
      ])
    }
    a = newA
    b = newB
  }
  return steps
}
function update() {
  // Main Loop
  question = document.getElementById("input").value
  if (question != "" && question.includes("=")) {
    let solved = solve(question)
    document.getElementById("results").innerHTML = ""
    for (let step of solved) {
      document.getElementById("results").innerHTML += `
      <div class="step">
        <small>${step[0]}</small>
        <p>${step[1]}</p>
      </div>`
    }
  } else {
    document.getElementById("results").innerHTML = ""
  }
}

setInterval(update, 1000)
