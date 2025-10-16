class Calculator {
    constructor(displayElement) {
        this.display = displayElement;
        this.clear();
        this.history = [];
    }

    //reset the calculator
    clear() {
        this.stored = '';
        this.current = '';
        this.operator = null;
        this.updateDisplay();
    }

    //backspace function, it deletes numbers one by one from right to left
    backspace() {
        if (this.current.length > 0) {
            this.current = this.current.slice(0, -1);
        }

        if (this.current === '') {
            this.current = '0';
        }

        this.updateDisplay();
    }

    //shows current number on the display box
    updateDisplay() {
        console.log('updateDisplay', this.current);
        this.display.innerText = this.current === '' ? '0' : this.current;
    }

    //operation function : +, -, *, /
    assignOperator(operator) {
        if (this.current === '' && this.expression === '') return;

        this.expression += this.current;
        this.expression += operator;
        this.current = '';

        this.updateDisplay();
        console.log("Expression:", this.expression);
    }

    assignNumber(numberString) {
        if (numberString === '.' && this.current.includes('.')) return; //handling decimals

        if (numberString === '.' && this.current === '') {
            this.current = '0.';
        } else {
            this.current = this.current.concat(numberString);
        }

        this.updateDisplay();
    }

    compute() {
        this.expression += this.current;
        let expr = this.expression.replace(/x/g, '*'); //this is cruicial, since I already change * into x in the HTML,
                                                        // so need to replace the x back into * to execute the multiplication function

        try {  //this will run, and continue normally if theres no error
            let result = eval(expr);
            if (!isFinite(result)) {
                this.current = 'Error'; //for division by zero
            } else {
                this.current = result.toString();

                this.history.push(`${expr} = ${this.current}`); //save to history
            }
        } catch (e) { //e : error
            this.current = 'Error';

        }

        this.expression = '';
        this.updateHistory();
        this.updateDisplay();
    }

    updateHistory() {
        const historyElement = document.getElementById('history');
        historyElement.innerHTML = this.history
            .slice(-5) //show the last 5 calculations
            .map(item => `<div>${item}</div>`)
            .join('');
    }

    onButtonPress(button) {
        const classes = button.classList;
        const value = button.innerText;

        if (classes.contains('clear')) {
            this.clear();
        } else if (classes.contains('backspace')) {
            this.backspace();
        } else if (classes.contains('operator')) {
            if (value === '=') {
                this.compute();
            } else {
                this.assignOperator(value);
            }
        } else {
            this.assignNumber(value);
        }
    }
}

const myCalculator = new Calculator(document.getElementById('display'));
document.querySelectorAll('button').forEach((button) =>
{button.addEventListener('click', () => { myCalculator.onButtonPress(button)})})