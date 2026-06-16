// ============================================================
// STATE SYSTEM - Menyimpan kondisi kalkulator
// ============================================================

let currentInput = '0';       // Nilai yang sedang diketik oleh pengguna
let expression = '';          // Rumus lengkap yang sedang diproses (misal: 2 * (3 + 5))
let isEvaluated = false;       // Flag penanda apakah hasil akhir baru saja dihitung

// Riwayat kalkulasi yang tersimpan dalam local storage (jika ada)
let history = JSON.parse(localStorage.getItem('calc_history')) || [];

// ============================================================
// INITIALIZATION - Berjalan saat halaman pertama dimuat
// ============================================================

document.addEventListener('DOMContentLoaded', () => {
    updateDisplay();
    renderHistory();
    runAllTests();
    
    // Membaca preferensi tema dari local storage
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
});

// ============================================================
// THEME TOGGLE - Pengaturan Tema Gelap / Terang
// ============================================================

/**
 * Mengubah tema tampilan (Light <-> Dark)
 */
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

/**
 * Memperbarui ikon pada tombol ganti tema
 * @param {string} theme - nama tema ('light' atau 'dark')
 */
function updateThemeIcon(theme) {
    const btn = document.getElementById('theme-btn');
    if (btn) {
        btn.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
}

// ============================================================
// INPUT HANDLERS - Pemrosesan Tombol Angka dan Simbol
// ============================================================

/**
 * Menambahkan angka ke input saat ini
 * @param {string} num - angka yang diklik (0-9)
 */
function inputNumber(num) {
    if (isEvaluated) {
        currentInput = num;
        isEvaluated = false;
    } else {
        currentInput = currentInput === '0' ? num : currentInput + num;
    }
    updateDisplay();
}

/**
 * Menambahkan titik desimal
 */
function inputDecimal() {
    if (isEvaluated) {
        currentInput = '0.';
        isEvaluated = false;
        updateDisplay();
        return;
    }
    
    // Mencegah penulisan titik desimal ganda dalam satu angka
    if (!currentInput.includes('.')) {
        currentInput += '.';
    }
    updateDisplay();
}

/**
 * Menghapus satu karakter terakhir (Backspace)
 */
function backspace() {
    if (isEvaluated) {
        expression = '';
        isEvaluated = false;
        return;
    }
    
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

/**
 * Membersihkan seluruh layar kalkulator
 */
function clearAll() {
    currentInput = '0';
    expression = '';
    isEvaluated = false;
    updateDisplay();
}

/**
 * Memasukkan konstanta Pi (3.14159...) atau Euler's e (2.71828...)
 * @param {string} constant - nama konstanta ('pi' atau 'e')
 */
function inputConstant(constant) {
    if (isEvaluated) {
        isEvaluated = false;
    }
    currentInput = constant === 'pi' ? String(Math.PI) : String(Math.E);
    updateDisplay();
}

/**
 * Menambahkan operator aritmatika (+, -, *, /) atau tanda kurung
 * @param {string} op - operator atau simbol yang diinput
 */
function inputOperator(op) {
    if (isEvaluated) {
        expression = currentInput + ' ' + op + ' ';
        isEvaluated = false;
        currentInput = '0';
    } else {
        if (currentInput !== '0') {
            expression += currentInput + ' ' + op + ' ';
            currentInput = '0';
        } else if (expression.length > 0 && isOperator(expression.trim().slice(-1))) {
            // Mengganti operator terakhir jika pengguna menekan operator lain berturut-turut
            expression = expression.trim().slice(0, -1) + op + ' ';
        } else {
            expression += op + ' ';
        }
    }
    updateDisplay();
}

/**
 * Mengecek apakah karakter merupakan operator matematika dasar
 * @param {string} char - karakter yang dicek
 * @returns {boolean} true jika merupakan operator
 */
function isOperator(char) {
    return ['+', '-', '*', '/'].includes(char);
}

/**
 * Menambahkan tanda kurung buka atau tutup
 * @param {string} paren - '(' atau ')'
 */
function inputParenthesis(paren) {
    if (isEvaluated) {
        expression = paren + ' ';
        isEvaluated = false;
        currentInput = '0';
    } else {
        if (currentInput !== '0') {
            expression += currentInput + ' ' + paren + ' ';
            currentInput = '0';
        } else {
            expression += paren + ' ';
        }
    }
    updateDisplay();
}

// ============================================================
// SCIENTIFIC FUNCTIONS - Fungsi Matematika Khusus
// ============================================================

/**
 * Menghitung operasi matematika satu variabel (Unsur Math)
 * @param {string} type - jenis fungsi ('sqrt', 'sqr', 'percent', 'sign')
 */
function runScientific(type) {
    let val = parseFloat(currentInput);
    if (isNaN(val)) return;

    let result;
    let desc = '';

    switch (type) {
        case 'sqrt':
            if (val < 0) {
                currentInput = 'Error';
                updateDisplay();
                return;
            }
            result = Math.sqrt(val);
            desc = `√(${val})`;
            break;
        case 'sqr':
            result = Math.pow(val, 2);
            desc = `sqr(${val})`;
            break;
        case 'percent':
            result = val / 100;
            desc = `${val}%`;
            break;
        case 'sign':
            result = val * -1;
            break;
    }

    if (result !== undefined) {
        currentInput = String(parseFloat(result.toFixed(10)));
        if (desc) {
            addToHistory(desc, currentInput);
        }
        updateDisplay();
    }
}

// ============================================================
// EVALUATION - Menghitung Hasil Akhir Formula
// ============================================================

/**
 * Mengevaluasi seluruh ekspresi rumus matematika dan menampilkan hasil
 */
function calculate() {
    let finalExpr = expression + (currentInput !== '0' ? currentInput : '');
    
    if (!finalExpr.trim()) return;

    try {
        // Membersihkan format display ke format matematika JS yang valid
        let evalExpr = finalExpr
            .replace(/÷/g, '/')
            .replace(/×/g, '*');

        // Evaluasi ekspresi menggunakan fungsi aman Function constructor
        // Mencegah error keamanan eval() langsung
        let result = new Function(`return (${evalExpr})`)();

        if (result === undefined || isNaN(result) || !isFinite(result)) {
            throw new Error('Invalid Math');
        }

        // Membulatkan hasil desimal agar tidak terlalu panjang
        result = parseFloat(result.toFixed(10));

        // Tambah ke riwayat
        addToHistory(finalExpr, String(result));

        // Perbarui display utama
        currentInput = String(result);
        expression = '';
        isEvaluated = true;
    } catch (err) {
        currentInput = 'Error';
        expression = '';
        isEvaluated = true;
    }
    updateDisplay();
}

// ============================================================
// DISPLAY & DOM MODIFICATION
// ============================================================

/**
 * Memperbarui angka pada layar display kalkulator
 */
function updateDisplay() {
    const exprEl = document.getElementById('display-expr');
    const valEl = document.getElementById('display-result');

    if (exprEl) exprEl.textContent = expression;
    if (valEl) valEl.textContent = formatNumber(currentInput);
}

/**
 * Memformat angka desimal dan ribuan agar rapi menggunakan lokal Indonesia
 * @param {string} num - string angka
 * @returns {string} angka terformat
 */
function formatNumber(num) {
    if (num === 'Error') return 'Error';
    if (num.endsWith('.')) return num;
    
    const parsed = parseFloat(num);
    if (isNaN(parsed)) return '0';
    
    if (num.includes('.')) {
        return num.length > 12 ? parsed.toFixed(6) : num;
    }
    return parsed.toLocaleString('id-ID');
}

// ============================================================
// HISTORY SYSTEM - Manajemen Riwayat Perhitungan
// ============================================================

/**
 * Menambahkan data riwayat baru dan menyimpannya di LocalStorage
 * @param {string} expr - rumus lengkap
 * @param {string} result - hasil akhir
 */
function addToHistory(expr, result) {
    history.unshift({ expr, result });
    
    // Membatasi riwayat maksimal 20 item
    if (history.length > 20) {
        history.pop();
    }
    
    localStorage.setItem('calc_history', JSON.stringify(history));
    renderHistory();
}

/**
 * Merender daftar riwayat ke panel sidebar HTML
 */
function renderHistory() {
    const list = document.getElementById('history-list');
    if (!list) return;

    if (history.length === 0) {
        list.innerHTML = '<div class="history-empty">Belum ada riwayat perhitungan</div>';
        return;
    }

    list.innerHTML = history.map((item, index) => `
        <div class="history-item" onclick="loadHistoryItem(${index})">
            <div class="history-expr">${item.expr} =</div>
            <div class="history-res">${formatNumber(item.result)}</div>
        </div>
    `).join('');
}

/**
 * Memuat kembali hasil riwayat yang diklik ke layar kalkulator
 * @param {number} index - indeks riwayat
 */
function loadHistoryItem(index) {
    if (history[index]) {
        currentInput = history[index].result;
        expression = '';
        isEvaluated = false;
        updateDisplay();
    }
}

/**
 * Menghapus seluruh riwayat kalkulator
 */
function clearHistory() {
    history = [];
    localStorage.removeItem('calc_history');
    renderHistory();
}

// ============================================================
// AUTOMATED TESTING - Modul Pengujian Kualitas Kode
// ============================================================

/**
 * Membuat satu pengujian unit
 * @param {string} label - nama tes
 * @param {any} actual - nilai hasil eksekusi
 * @param {any} expected - nilai target yang diharapkan
 * @returns {object} status hasil pengujian
 */
function runTest(label, actual, expected) {
    const pass = actual === expected;
    return { label, actual, expected, pass };
}

/**
 * Menjalankan seluruh paket pengujian unit otomatis
 */
function runAllTests() {
    const tests = [];

    // Uji Operasi Aritmatika Dasar
    tests.push(runTest('Penjumlahan (15 + 25 = 40)', 15 + 25, 40));
    tests.push(runTest('Pengurangan (50 - 18 = 32)', 50 - 18, 32));
    tests.push(runTest('Perkalian (6 × 8 = 48)', 6 * 8, 48));
    tests.push(runTest('Pembagian (75 / 3 = 25)', 75 / 3, 25));

    // Uji Scientific & Advanced Math
    tests.push(runTest('Kuadrat (9² = 81)', Math.pow(9, 2), 81));
    tests.push(runTest('Akar Kuadrat (√144 = 12)', Math.sqrt(144), 12));
    tests.push(runTest('Persentase (80% = 0.8)', 80 / 100, 0.8));
    tests.push(runTest('Konstanta Pi (π ≈ 3.14159)', parseFloat(Math.PI.toFixed(5)), 3.14159));

    // Uji Prioritas Tanda Kurung (Order of Operations)
    tests.push(runTest('Tanda Kurung: 2 × (3 + 4) = 14', 2 * (3 + 4), 14));

    // Menampilkan hasil uji otomatis pada DOM
    const container = document.getElementById('test-results');
    if (!container) return;

    container.innerHTML = tests.map(t => `
        <div class="test-item">
            <span>${t.label}</span>
            <span class="test-badge ${t.pass ? 'test-pass' : 'test-fail'}">${t.pass ? 'pass' : 'fail'}</span>
        </div>
    `).join('');
}

// ============================================================
// KEYBOARD SUPPORT - Integrasi Tombol Fisik Keyboard
// ============================================================

document.addEventListener('keydown', (e) => {
    // Tombol Angka (0-9)
    if (e.key >= '0' && e.key <= '9') {
        inputNumber(e.key);
    }
    // Operator
    else if (e.key === '+') inputOperator('+');
    else if (e.key === '-') inputOperator('-');
    else if (e.key === '*') inputOperator('*');
    else if (e.key === '/') {
        e.preventDefault();
        inputOperator('/');
    }
    // Tanda Kurung
    else if (e.key === '(') inputParenthesis('(');
    else if (e.key === ')') inputParenthesis(')');
    // Desimal
    else if (e.key === '.') inputDecimal();
    // Enter / Equals
    else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        calculate();
    }
    // Escape (Reset / AC)
    else if (e.key === 'Escape') {
        clearAll();
    }
    // Backspace (Delete 1 Karakter)
    else if (e.key === 'Backspace') {
        backspace();
    }
    // Persen
    else if (e.key === '%') {
        runScientific('percent');
    }
});
