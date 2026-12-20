const expressionLine = document.getElementById('phep-tinh');
const resultLine = document.getElementById('ket-qua');
const keypad = document.getElementById('ban-phim');

const MAX_DIGITS = 15;
const KEYBOARD = { '*': '×', '/': '÷', '-': '−', '(': '()', ')': '()', ',': '.', Enter: '=', Escape: 'C' };

let expression = '';
let finished = false;

const calculate = (text) => {
    const tokens = text.match(/\d+\.?\d*(e[+-]\d+)?|\D/g) || [];
    let position = 0;

    const readValue = () => {
        const token = tokens[position++];
        if (token === '(') {
            const value = readSum();
            if (tokens[position++] !== ')') throw new Error('Thiếu dấu đóng ngoặc');
            return value;
        }
        if (token === undefined || Number.isNaN(Number(token))) throw new Error('Biểu thức chưa đầy đủ');
        return Number(token);
    };

    const readPercent = () => {
        let value = readValue();
        while (tokens[position] === '%') {
            position++;
            value /= 100;
        }
        return value;
    };

    const readSigned = () => {
        if (tokens[position] !== '−') return readPercent();
        position++;
        return -readSigned();
    };

    const readProduct = () => {
        let value = readSigned();
        while (tokens[position] === '×' || tokens[position] === '÷') {
            const operator = tokens[position++];
            const right = readSigned();
            if (operator === '÷' && right === 0) throw new Error('Không thể chia cho 0');
            value = operator === '×' ? value * right : value / right;
        }
        return value;
    };

    const readSum = () => {
        let value = readProduct();
        while (tokens[position] === '+' || tokens[position] === '−') {
            const operator = tokens[position++];
            const right = readProduct();
            value = operator === '+' ? value + right : value - right;
        }
        return value;
    };

    const result = readSum();
    if (!Number.isFinite(result)) throw new Error('Kết quả quá lớn');
    return Number(result.toPrecision(MAX_DIGITS));
};

const formatNumber = (number) => String(number).replace(/^-/, '−');

const formatExpression = (text) => text
    .replace(/(?<!e)([+×÷])/g, ' $1 ')
    .replace(/(?<=[\d.)%])−/g, ' − ');

const showResult = (text, isError = false) => {
    resultLine.textContent = text;
    resultLine.classList.toggle('loi', isError);
};

const addNumberKey = (key) => {
    if (/[)%]$/.test(expression)) expression += '×';
    const current = expression.match(/[\d.]*$/)[0];
    if (key === '.') {
        if (!current.includes('.')) expression += current ? '.' : '0.';
        return;
    }
    if (current === '0') expression = expression.slice(0, -1);
    if (current.replace('.', '').length < MAX_DIGITS) expression += key;
};

const addOperator = (key) => {
    if (key === '−' && (expression === '' || /[(×÷]$/.test(expression))) {
        expression += key;
        return;
    }
    const base = expression.replace(/[+−×÷]+$/, '');
    if (base !== '' && !base.endsWith('(')) expression = base + key;
};

const addParenthesis = () => {
    const open = expression.split('(').length - expression.split(')').length;
    const afterValue = /[\d.)%]$/.test(expression);
    if (afterValue && open > 0) expression += ')';
    else expression += afterValue ? '×(' : '(';
};

const showAnswer = () => {
    if (expression === '') return;
    try {
        const answer = formatNumber(calculate(expression));
        showResult(answer);
        expression = answer;
        finished = true;
    } catch (error) {
        showResult(error.message, true);
    }
};

const pressKey = (key) => {
    if (key === '=') {
        if (!finished) showAnswer();
        return;
    }
    if (key === 'C' || (finished && /[\d.()]/.test(key))) expression = '';
    finished = false;

    if (/[\d.]/.test(key)) addNumberKey(key);
    else if (key === '()') addParenthesis();
    else if (key === '%' && /[\d.)]$/.test(expression)) expression += '%';
    else if (/[+−×÷]/.test(key)) addOperator(key);

    expressionLine.textContent = formatExpression(expression);
    showResult('0');
};

keypad.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button) pressKey(button.dataset.phim);
});

document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    const key = KEYBOARD[event.key] || event.key;
    if (!/^([\d.+−×÷%=C]|\(\))$/.test(key)) return;
    event.preventDefault();
    pressKey(key);
});
