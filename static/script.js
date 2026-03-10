
// Historical Data from CSV
const historicalData = [
    // PT. TOYO DENSO INDONESIA
    { tanggal: "2023-01-01", perusahaan: "PT. TOYO DENSO INDONESIA", nama_barang: "99/59 x 90 x 0,03", satuan: "pcs", jumlah_terjual: 100 },
    { tanggal: "2023-02-01", perusahaan: "PT. TOYO DENSO INDONESIA", nama_barang: "99/59 x 90 x 0,03", satuan: "pcs", jumlah_terjual: 120 },
    { tanggal: "2023-03-01", perusahaan: "PT. TOYO DENSO INDONESIA", nama_barang: "99/59 x 90 x 0,03", satuan: "pcs", jumlah_terjual: 115 },
    
    { tanggal: "2023-01-01", perusahaan: "PT. TOYO DENSO INDONESIA", nama_barang: "64/38 x 34 x 0,03", satuan: "pcs", jumlah_terjual: 110 },
    { tanggal: "2023-02-01", perusahaan: "PT. TOYO DENSO INDONESIA", nama_barang: "64/38 x 34 x 0,03", satuan: "pcs", jumlah_terjual: 130 },
    
    { tanggal: "2023-01-01", perusahaan: "PT. TOYO DENSO INDONESIA", nama_barang: "13 x 14 x 0,05", satuan: "pcs", jumlah_terjual: 105 },
    { tanggal: "2023-02-01", perusahaan: "PT. TOYO DENSO INDONESIA", nama_barang: "13 x 14 x 0,05", satuan: "pcs", jumlah_terjual: 95 },

    // PT. DAESANG FOOD INDONESIA
    { tanggal: "2023-01-01", perusahaan: "PT. DAESANG FOOD INDONESIA", nama_barang: "60 x 100 x 0,075", satuan: "pcs", jumlah_terjual: 80 },
    { tanggal: "2023-02-01", perusahaan: "PT. DAESANG FOOD INDONESIA", nama_barang: "60 x 100 x 0,075", satuan: "pcs", jumlah_terjual: 90 },
    
    { tanggal: "2023-01-01", perusahaan: "PT. DAESANG FOOD INDONESIA", nama_barang: "20 x 34 x 0,05", satuan: "pcs", jumlah_terjual: 85 },
    { tanggal: "2023-02-01", perusahaan: "PT. DAESANG FOOD INDONESIA", nama_barang: "20 x 34 x 0,05", satuan: "pcs", jumlah_terjual: 75 },

    // PT. YASUFUKU INDONESIA
    { tanggal: "2023-01-01", perusahaan: "PT. YASUFUKU INDONESIA", nama_barang: "21 x 32 x 0,08", satuan: "pcs", jumlah_terjual: 200 },
    { tanggal: "2023-02-01", perusahaan: "PT. YASUFUKU INDONESIA", nama_barang: "21 x 32 x 0,08", satuan: "pcs", jumlah_terjual: 220 },
    
    { tanggal: "2023-01-01", perusahaan: "PT. YASUFUKU INDONESIA", nama_barang: "21 x 37 x 0,08", satuan: "pcs", jumlah_terjual: 210 },
    { tanggal: "2023-02-01", perusahaan: "PT. YASUFUKU INDONESIA", nama_barang: "21 x 37 x 0,08", satuan: "pcs", jumlah_terjual: 190 },

    // PT. WHAIN
    { tanggal: "2023-01-01", perusahaan: "PT. WHAIN", nama_barang: "25 x 45 x 0,05", satuan: "pcs", jumlah_terjual: 50 },
    { tanggal: "2023-02-01", perusahaan: "PT. WHAIN", nama_barang: "25 x 45 x 0,05", satuan: "pcs", jumlah_terjual: 60 },

    // PT. APM ARMADA SUSPENSION
    { tanggal: "2023-01-01", perusahaan: "PT. APM ARMADA SUSPENSION", nama_barang: "17 X 50 X 250", satuan: "pcs", jumlah_terjual: 300 },
    { tanggal: "2023-02-01", perusahaan: "PT. APM ARMADA SUSPENSION", nama_barang: "17 X 50 X 250", satuan: "pcs", jumlah_terjual: 350 },

    // PT. APM LEAF SPRINGS INDONESIA
    { tanggal: "2023-01-01", perusahaan: "PT. APM LEAF SPRINGS INDONESIA", nama_barang: "STRETCH FILM JUMBO", satuan: "roll", jumlah_terjual: 500 },
    { tanggal: "2023-02-01", perusahaan: "PT. APM LEAF SPRINGS INDONESIA", nama_barang: "STRETCH FILM JUMBO", satuan: "roll", jumlah_terjual: 450 }
];

// Initial Inventory Data (fallback if localStorage is empty)
const initialInventory = [
    // PT. TOYO DENSO INDONESIA
    { id: 1, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "99/59 x 90 x 0,03", satuan: "pcs", stok: 1000, status: "Ada", lokasi: "A-01" },
    { id: 2, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "64/38 x 34 x 0,03", satuan: "pcs", stok: 500, status: "Ada", lokasi: "A-02" },
    { id: 3, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "13 x 14 x 0,05", satuan: "pcs", stok: 200, status: "Ada", lokasi: "A-03" },
    { id: 4, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "25 x 40 x 0,05", satuan: "pcs", stok: 300, status: "Ada", lokasi: "A-04" },
    { id: 5, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "30 x 45 x 0,05", satuan: "pcs", stok: 400, status: "Ada", lokasi: "A-05" },
    { id: 6, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "40 x 60 x 0,05", satuan: "pcs", stok: 150, status: "Ada", lokasi: "A-06" },
    { id: 7, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "90 x 100 x 0,03_Sheet", satuan: "pcs", stok: 600, status: "Ada", lokasi: "A-07" },
    { id: 8, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "90 x 100 x 0,05_Sheet", satuan: "pcs", stok: 700, status: "Ada", lokasi: "A-08" },
    { id: 9, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "90 x 120 x 0,05", satuan: "pcs", stok: 800, status: "Ada", lokasi: "A-09" },
    { id: 10, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "60 x 100 x 0,05", satuan: "pcs", stok: 900, status: "Ada", lokasi: "A-10" },
    { id: 11, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "100 x 120 x 0,03", satuan: "pcs", stok: 100, status: "Ada", lokasi: "B-01" },
    { id: 12, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "PESL002", satuan: "pcs", stok: 250, status: "Ada", lokasi: "B-02" },
    { id: 13, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "PESL004", satuan: "pcs", stok: 350, status: "Ada", lokasi: "B-03" },
    { id: 14, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "20 x 35 x 0,05", satuan: "pcs", stok: 450, status: "Ada", lokasi: "B-04" },
    { id: 15, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "15 x 30 x 0,05", satuan: "pcs", stok: 550, status: "Ada", lokasi: "B-05" },
    { id: 16, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "7 Micron", satuan: "pcs", stok: 650, status: "Ada", lokasi: "B-06" },
    { id: 17, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "20 Micron", satuan: "pcs", stok: 750, status: "Ada", lokasi: "B-07" },
    { id: 18, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "90 x 100 x 0,03", satuan: "pcs", stok: 850, status: "Ada", lokasi: "B-08" },
    { id: 19, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "PEB0007", satuan: "pcs", stok: 950, status: "Ada", lokasi: "B-09" },
    { id: 20, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "PEB0011", satuan: "pcs", stok: 1050, status: "Ada", lokasi: "B-10" },
    { id: 21, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "100 x 120 x 0.03", satuan: "pcs", stok: 1150, status: "Ada", lokasi: "C-01" },
    { id: 22, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "100 x 120 x 0,05", satuan: "pcs", stok: 1250, status: "Ada", lokasi: "C-02" },
    { id: 23, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "60 x 100 x 0,05 HITAM", satuan: "pcs", stok: 1350, status: "Ada", lokasi: "C-03" },
    { id: 24, perusahaan: "PT. TOYO DENSO INDONESIA", barang: "90 x 120 x 0,05 HITAM", satuan: "pcs", stok: 1450, status: "Ada", lokasi: "C-04" },

    // PT. DAESANG FOOD INDONESIA
    { id: 25, perusahaan: "PT. DAESANG FOOD INDONESIA", barang: "60 x 100 x 0,075", satuan: "pcs", stok: 500, status: "Ada", lokasi: "D-01" },
    { id: 26, perusahaan: "PT. DAESANG FOOD INDONESIA", barang: "20 x 34 x 0,05", satuan: "pcs", stok: 600, status: "Ada", lokasi: "D-02" },
    { id: 27, perusahaan: "PT. DAESANG FOOD INDONESIA", barang: "22 x 25 x 0,05", satuan: "pcs", stok: 700, status: "Ada", lokasi: "D-03" },
    { id: 28, perusahaan: "PT. DAESANG FOOD INDONESIA", barang: "22 x 29 x 0,05", satuan: "pcs", stok: 800, status: "Ada", lokasi: "D-04" },
    { id: 29, perusahaan: "PT. DAESANG FOOD INDONESIA", barang: "27 x 40 x 0,05", satuan: "pcs", stok: 900, status: "Ada", lokasi: "D-05" },
    { id: 30, perusahaan: "PT. DAESANG FOOD INDONESIA", barang: "23 x 33 x 0,05", satuan: "pcs", stok: 1000, status: "Ada", lokasi: "D-06" },

    // PT. YASUFUKU INDONESIA
    { id: 31, perusahaan: "PT. YASUFUKU INDONESIA", barang: "21 x 32 x 0,08", satuan: "pcs", stok: 300, status: "Ada", lokasi: "E-01" },
    { id: 32, perusahaan: "PT. YASUFUKU INDONESIA", barang: "21 x 37 x 0,08", satuan: "pcs", stok: 400, status: "Ada", lokasi: "E-02" },
    { id: 33, perusahaan: "PT. YASUFUKU INDONESIA", barang: "21 x 40 x 0,08", satuan: "pcs", stok: 500, status: "Ada", lokasi: "E-03" },
    { id: 34, perusahaan: "PT. YASUFUKU INDONESIA", barang: "22 x 32 x 0,08", satuan: "pcs", stok: 600, status: "Ada", lokasi: "E-04" },
    { id: 35, perusahaan: "PT. YASUFUKU INDONESIA", barang: "22 x 37 x 0,08", satuan: "pcs", stok: 700, status: "Ada", lokasi: "E-05" },
    { id: 36, perusahaan: "PT. YASUFUKU INDONESIA", barang: "22 x 27 x 0,03", satuan: "pcs", stok: 800, status: "Ada", lokasi: "E-06" },
    { id: 37, perusahaan: "PT. YASUFUKU INDONESIA", barang: "22 x 40 x 0,08", satuan: "pcs", stok: 900, status: "Ada", lokasi: "E-07" },
    { id: 38, perusahaan: "PT. YASUFUKU INDONESIA", barang: "PEB0004", satuan: "pcs", stok: 1000, status: "Ada", lokasi: "E-08" },
    { id: 39, perusahaan: "PT. YASUFUKU INDONESIA", barang: "PEB0008", satuan: "pcs", stok: 1100, status: "Ada", lokasi: "E-09" },
    { id: 40, perusahaan: "PT. YASUFUKU INDONESIA", barang: "PPB0001", satuan: "pcs", stok: 1200, status: "Ada", lokasi: "E-10" },
    { id: 41, perusahaan: "PT. YASUFUKU INDONESIA", barang: "PBHD001", satuan: "pcs", stok: 1300, status: "Ada", lokasi: "A-11" },
    { id: 42, perusahaan: "PT. YASUFUKU INDONESIA", barang: "40 x 80 x 0,08", satuan: "pcs", stok: 1400, status: "Ada", lokasi: "A-12" },
    { id: 43, perusahaan: "PT. YASUFUKU INDONESIA", barang: "22,5 x 30 x 0,08 HIJAU", satuan: "pcs", stok: 1500, status: "Ada", lokasi: "A-13" },
    { id: 44, perusahaan: "PT. YASUFUKU INDONESIA", barang: "23 x 35 x 0,08 HIJAU", satuan: "pcs", stok: 1600, status: "Ada", lokasi: "A-14" },
    { id: 45, perusahaan: "PT. YASUFUKU INDONESIA", barang: "23 x 35 x 0,08", satuan: "pcs", stok: 1700, status: "Ada", lokasi: "A-15" },
    { id: 46, perusahaan: "PT. YASUFUKU INDONESIA", barang: "PLASTIK WRAPPING", satuan: "roll", stok: 50, status: "Ada", lokasi: "A-16" },

    // PT. WHAIN
    { id: 47, perusahaan: "PT. WHAIN", barang: "25 x 45 x 0,05", satuan: "pcs", stok: 400, status: "Ada", lokasi: "B-11" },
    { id: 48, perusahaan: "PT. WHAIN", barang: "24 x 45 x 0,05", satuan: "pcs", stok: 500, status: "Ada", lokasi: "B-12" },
    { id: 49, perusahaan: "PT. WHAIN", barang: "35 x 50 x 0,05", satuan: "pcs", stok: 600, status: "Ada", lokasi: "B-13" },
    { id: 50, perusahaan: "PT. WHAIN", barang: "17 x 20 x 0,07", satuan: "pcs", stok: 700, status: "Ada", lokasi: "B-14" },
    { id: 51, perusahaan: "PT. WHAIN", barang: "17 x 20 x 0,08", satuan: "pcs", stok: 800, status: "Ada", lokasi: "B-15" },
    { id: 52, perusahaan: "PT. WHAIN", barang: "17 x 20 x 0,05", satuan: "pcs", stok: 900, status: "Ada", lokasi: "B-16" },
    { id: 53, perusahaan: "PT. WHAIN", barang: "13 x 30 x 0,02", satuan: "pcs", stok: 1000, status: "Ada", lokasi: "B-17" },

    // PT. APM ARMADA SUSPENSION
    { id: 54, perusahaan: "PT. APM ARMADA SUSPENSION", barang: "17 X 50 X 250", satuan: "pcs", stok: 2000, status: "Ada", lokasi: "C-11" },
    { id: 55, perusahaan: "PT. APM ARMADA SUSPENSION", barang: "85 X 35 X 0,03", satuan: "pcs", stok: 3000, status: "Ada", lokasi: "C-12" },
    { id: 56, perusahaan: "PT. APM ARMADA SUSPENSION", barang: "85 X 35 X 0,10", satuan: "pcs", stok: 4000, status: "Ada", lokasi: "C-13" },

    // PT. APM LEAF SPRINGS INDONESIA
    { id: 57, perusahaan: "PT. APM LEAF SPRINGS INDONESIA", barang: "STRETCH FILM JUMBO", satuan: "roll", stok: 100, status: "Ada", lokasi: "D-11" },
    { id: 58, perusahaan: "PT. APM LEAF SPRINGS INDONESIA", barang: "85 X 35 X 0,03", satuan: "pcs", stok: 5000, status: "Ada", lokasi: "D-12" }
];

let currentPredictItemId = null;

// Helper to get inventory from LocalStorage
function getInventory() {
    try {
        const data = localStorage.getItem('gudang_inventory');
        if (!data) {
            localStorage.setItem('gudang_inventory', JSON.stringify(initialInventory));
            return initialInventory;
        }
        return JSON.parse(data);
    } catch (e) {
        console.error("LocalStorage error:", e);
        return initialInventory;
    }
}

// Helper to save inventory to LocalStorage
function saveInventory(inventory) {
    try {
        localStorage.setItem('gudang_inventory', JSON.stringify(inventory));
    } catch (e) {
        console.error("Save error:", e);
    }
}

// Helper to get unique companies
function getUniqueCompanies() {
    const inventory = getInventory();
    const csvCompanies = historicalData.map(d => d.perusahaan);
    const invCompanies = inventory.map(d => d.perusahaan);
    return [...new Set([...csvCompanies, ...invCompanies])].sort();
}

document.addEventListener('DOMContentLoaded', () => {
    console.log("Aplikasi Gudang PT. SEIGO SELARAS INDONESIA dimuat.");
    try {
        checkLogin();
        
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const dateElem = document.getElementById('current-date');
        if (dateElem) {
            dateElem.innerText = new Date().toLocaleDateString('id-ID', options);
        }
        
        populateCompanyDropdowns();
        showSection('dashboard');

        // Add enter key listener for login
        const loginPass = document.getElementById('login-password');
        if (loginPass) {
            loginPass.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') handleLogin();
            });
        }
    } catch (err) {
        console.error("Inisialisasi gagal:", err);
    }
});

// Authentication Logic
function checkLogin() {
    try {
        const isLoggedIn = sessionStorage.getItem('gudang_isLoggedIn');
        const loginPage = document.getElementById('login-page');
        const mainApp = document.getElementById('main-app');

        console.log("Status Login:", isLoggedIn);

        if (isLoggedIn === 'true') {
            if (loginPage) loginPage.style.display = 'none';
            if (mainApp) mainApp.style.display = 'flex';
        } else {
            if (loginPage) loginPage.style.display = 'flex';
            if (mainApp) mainApp.style.display = 'none';
        }
    } catch (e) {
        console.error("Cek login gagal:", e);
    }
}

function handleLogin() {
    try {
        const userElem = document.getElementById('login-username');
        const passElem = document.getElementById('login-password');
        const errorMsg = document.getElementById('login-error');

        if (!userElem || !passElem) return;

        const user = userElem.value.trim();
        const pass = passElem.value.trim();

        console.log("Mencoba login dengan:", user);

        // Simple hardcoded admin credentials
        if (user === 'admin' && pass === 'admin123') {
            sessionStorage.setItem('gudang_isLoggedIn', 'true');
            checkLogin();
        } else {
            if (errorMsg) errorMsg.style.display = 'block';
        }
    } catch (e) {
        console.error("Login gagal:", e);
        alert("Terjadi kesalahan saat login.");
    }
}

function handleLogout() {
    sessionStorage.removeItem('gudang_isLoggedIn');
    location.reload();
}

function populateCompanyDropdowns() {
    const companies = getUniqueCompanies();
    
    // Sidebar Nav
    const navList = document.getElementById('company-nav-list');
    if (navList) {
        navList.innerHTML = '';
        companies.forEach(company => {
            const li = document.createElement('li');
            li.innerHTML = `<a href="#" onclick="selectCompany('${company}')"><i class="fas fa-building"></i> <span>${company}</span></a>`;
            navList.appendChild(li);
        });
    }

    // Prediction Dropdown
    const pSelect = document.getElementById('perusahaan');
    if (pSelect) {
        const currentValue = pSelect.value;
        pSelect.innerHTML = '<option value="" disabled selected>Pilih Klien Perusahaan</option>';
        companies.forEach(company => {
            const opt = document.createElement('option');
            opt.value = company;
            opt.textContent = company;
            pSelect.appendChild(opt);
        });
        if (currentValue) pSelect.value = currentValue;
    }
}

function showSection(sectionId) {
    document.querySelectorAll('.app-section').forEach(s => s.style.display = 'none');
    const target = document.getElementById(`section-${sectionId}`);
    if (target) target.style.display = 'block';
    
    document.querySelectorAll('.sidebar-nav li').forEach(li => li.classList.remove('active'));
    const navItem = document.getElementById(`nav-${sectionId}`);
    if (navItem) navItem.classList.add('active');

    if (sectionId === 'inventory') fetchInventory();
}

function updateItems() {
    const perusahaanElem = document.getElementById('perusahaan');
    const itemSelect = document.getElementById('nama_barang');
    const unitSelect = document.getElementById('satuan');
    
    if (!perusahaanElem || !itemSelect) return;
    const perusahaan = perusahaanElem.value;
    
    // Get items from historical data
    const csvItems = historicalData
        .filter(d => d.perusahaan === perusahaan)
        .map(d => ({ nama_barang: d.nama_barang, satuan: d.satuan }));
    
    // Get items from inventory
    const invItems = getInventory()
        .filter(d => d.perusahaan === perusahaan)
        .map(d => ({ nama_barang: d.barang, satuan: d.satuan }));

    // Merge and unique
    const combined = [];
    const seen = new Set();
    [...csvItems, ...invItems].forEach(item => {
        if (!seen.has(item.nama_barang)) {
            seen.add(item.nama_barang);
            combined.push(item);
        }
    });
    
    itemSelect.innerHTML = '<option disabled selected>Pilih Barang...</option>';
    combined.forEach(item => {
        const option = document.createElement('option');
        option.value = item.nama_barang;
        option.textContent = item.nama_barang;
        option.dataset.satuan = item.satuan;
        itemSelect.appendChild(option);
    });

    itemSelect.onchange = () => {
        const selected = itemSelect.options[itemSelect.selectedIndex];
        if (selected && selected.dataset.satuan && unitSelect) {
            unitSelect.value = selected.dataset.satuan;
        }
    };
}

function fetchInventory() {
    const tbody = document.getElementById('inventory-table-body');
    if (!tbody) return;
    
    const data = getInventory();
    
    tbody.innerHTML = '';
    data.forEach(item => {
        const statusClass = item.status === 'Ada' ? 'ada' : 'tidak-ada';
        const row = `
            <tr>
                <td>${item.perusahaan}</td>
                <td>${item.barang}</td>
                <td>
                    <div class="edit-stock-cell">
                        <input type="number" value="${item.stok}" class="stock-input" onchange="updateStock(${item.id}, this.value)">
                    </div>
                </td>
                <td>${item.satuan}</td>
                <td>${item.lokasi}</td>
                <td>
                    <select class="status-toggle ${statusClass}" onchange="updateStatus(${item.id}, this)">
                        <option value="Ada" ${item.status === 'Ada' ? 'selected' : ''}>Ada</option>
                        <option value="Tidak Ada" ${item.status === 'Tidak Ada' ? 'selected' : ''}>Tidak Ada</option>
                    </select>
                </td>
                <td><button class="btn-table" onclick="selectCompany('${item.perusahaan}', '${item.barang}')">Prediksi</button></td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

function updateStock(id, newValue) {
    const inventory = getInventory();
    const index = inventory.findIndex(item => item.id === id);
    if (index !== -1) {
        inventory[index].stok = parseInt(newValue);
        inventory[index].status = inventory[index].stok > 0 ? "Ada" : "Tidak Ada";
        saveInventory(inventory);
        fetchInventory();
    }
}

function toggleAddForm() {
    const form = document.getElementById('add-inventory-form');
    if (form) form.style.display = form.style.display === 'none' ? 'block' : 'none';
}

function submitNewInventory() {
    const perusahaan = document.getElementById('new-perusahaan')?.value;
    const barang = document.getElementById('new-barang')?.value;
    const satuan = document.getElementById('new-satuan')?.value;
    const stok = document.getElementById('new-stok')?.value;
    const lokasi = document.getElementById('new-lokasi')?.value;

    if (!perusahaan || !barang || !stok || !lokasi) return alert('Mohon isi semua field!');

    const inventory = getInventory();
    const newId = inventory.length > 0 ? Math.max(...inventory.map(i => i.id)) + 1 : 1;
    
    inventory.push({
        id: newId,
        perusahaan,
        barang,
        satuan,
        stok: parseInt(stok),
        status: parseInt(stok) > 0 ? "Ada" : "Tidak Ada",
        lokasi
    });

    saveInventory(inventory);
    alert('Barang berhasil ditambahkan!');
    toggleAddForm();
    fetchInventory();
    populateCompanyDropdowns();
}

function updateStatus(id, selectElement) {
    const newStatus = selectElement.value;
    const inventory = getInventory();
    const index = inventory.findIndex(item => item.id === id);
    if (index !== -1) {
        inventory[index].status = newStatus;
        if (newStatus === "Tidak Ada") inventory[index].stok = 0;
        saveInventory(inventory);
        fetchInventory();
    }
}

function selectCompany(companyName, itemName = null) {
    showSection('dashboard');
    const cSelect = document.getElementById('perusahaan');
    if (cSelect) {
        cSelect.value = companyName;
        updateItems();
        
        if (itemName) {
            setTimeout(() => {
                const iSelect = document.getElementById('nama_barang');
                if (iSelect) {
                    iSelect.value = itemName;
                    iSelect.dispatchEvent(new Event('change'));
                }
            }, 100);
        }
    }
}

// Linear Regression Implementation
function simpleLinearRegression(data) {
    const n = data.length;
    if (n === 0) return { m: 0, b: 0 };
    if (n === 1) return { m: 0, b: data[0].y };

    let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
    for (let i = 0; i < n; i++) {
        sumX += data[i].x;
        sumY += data[i].y;
        sumXY += data[i].x * data[i].y;
        sumX2 += data[i].x * data[i].x;
    }

    const m = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
    const b = (sumY - m * sumX) / n;
    return { m, b };
}

function getDayOfYear(date) {
    const start = new Date(date.getFullYear(), 0, 0);
    const diff = date - start;
    const oneDay = 1000 * 60 * 60 * 24;
    return Math.floor(diff / oneDay);
}

function predictStock() {
    const pSelect = document.getElementById('perusahaan');
    const bSelect = document.getElementById('nama_barang');
    const sSelect = document.getElementById('satuan');
    const tInput = document.getElementById('tanggal');
    
    if (!pSelect || !bSelect || !tInput) return;

    const p = pSelect.value;
    const b = bSelect.value;
    const s = sSelect?.value || "";
    const t = tInput.value;

    const res = document.getElementById('result');
    const unitLabel = document.getElementById('result-unit');
    const locLabel = document.getElementById('storage-location');

    if (!p || !b || !t) return alert('Lengkapi data!');

    if (res) res.innerText = "...";
    const curStockVal = document.getElementById('current-stock-val');
    const needStockVal = document.getElementById('needed-stock-val');
    if (curStockVal) curStockVal.innerText = "...";
    if (needStockVal) needStockVal.innerText = "...";
    
    if (res) res.classList.add('loading-pulse');

    // Prepare data for regression
    const filteredData = historicalData
        .filter(d => d.perusahaan === p && d.nama_barang === b)
        .map(d => ({
            x: getDayOfYear(new Date(d.tanggal)),
            y: d.jumlah_terjual
        }));

    const targetDate = new Date(t);
    const targetDay = getDayOfYear(targetDate);
    let prediction = 0;

    if (filteredData.length > 0) {
        const { m, b: intercept } = simpleLinearRegression(filteredData);
        prediction = Math.max(0, Math.round(m * targetDay + intercept));
    } else {
        prediction = 0;
    }

    // Get current stock from LocalStorage
    const inventory = getInventory();
    const item = inventory.find(inv => 
        inv.perusahaan.trim().toUpperCase() === p.trim().toUpperCase() && 
        inv.barang.trim().toUpperCase() === b.trim().toUpperCase()
    );

    const current_stock = item ? item.stok : 0;
    const lokasi = item ? item.lokasi : "Belum Ditentukan";
    currentPredictItemId = item ? item.id : null;
    
    const needed_stock = Math.max(0, prediction - current_stock);

    setTimeout(() => {
        if (res) animateValue(res, 0, prediction, 1000);
        if (curStockVal) animateValue(curStockVal, 0, current_stock, 1000);
        if (needStockVal) animateValue(needStockVal, 0, needed_stock, 1000);
        
        if (needStockVal) {
            if (needed_stock > 0) {
                needStockVal.classList.add('highlight');
            } else {
                needStockVal.classList.remove('highlight');
            }
        }
        
        if (unitLabel) unitLabel.innerText = s.toUpperCase();
        if (locLabel) locLabel.innerText = lokasi;
        if (res) res.classList.remove('loading-pulse');
    }, 500);
}

function saveNewLayout() {
    const locInput = document.getElementById('new-location-input');
    if (!locInput) return;
    const newLoc = locInput.value;
    
    if (!currentPredictItemId) return alert('Lakukan prediksi barang terlebih dahulu!');
    if (!newLoc) return alert('Masukkan lokasi baru!');

    const inventory = getInventory();
    const index = inventory.findIndex(item => item.id === currentPredictItemId);
    if (index !== -1) {
        inventory[index].lokasi = newLoc;
        saveInventory(inventory);
        const locLabel = document.getElementById('storage-location');
        if (locLabel) locLabel.innerText = newLoc;
        alert('Lokasi tata letak berhasil diperbarui!');
    }
}

// Shelf Visualization
function openShelfVisualization() {
    const modal = document.getElementById('shelf-modal');
    const grid = document.getElementById('warehouse-grid');
    if (!modal || !grid) return;

    modal.style.display = "block";
    grid.innerHTML = '';

    const inventory = getInventory();
    const occupiedLocations = inventory.filter(i => i.status === 'Ada').map(i => i.lokasi);

    // Generate a 5x10 grid (A to E, 01 to 10)
    const rows = ['A', 'B', 'C', 'D', 'E'];
    rows.forEach(row => {
        for (let i = 1; i <= 10; i++) {
            const locCode = `${row}-${i < 10 ? '0' + i : i}`;
            const isOccupied = occupiedLocations.includes(locCode);
            const cell = document.createElement('div');
            cell.className = `shelf-cell ${isOccupied ? 'occupied' : 'empty'}`;
            cell.innerHTML = `<span>${locCode}</span>`;
            if (isOccupied) {
                const item = inventory.find(inv => inv.lokasi === locCode);
                if (item) cell.title = `${item.barang} (${item.perusahaan})`;
            }
            grid.appendChild(cell);
        }
    });
}

function closeShelfVisualization() {
    const modal = document.getElementById('shelf-modal');
    if (modal) modal.style.display = "none";
}

window.onclick = function(event) {
    const modal = document.getElementById('shelf-modal');
    if (event.target == modal) closeShelfVisualization();
}

function animateValue(obj, start, end, duration) {
    if (!obj) return;
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        const val = Math.floor(progress * (end - start) + start);
        obj.innerHTML = val;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            obj.innerHTML = end;
        }
    };
    window.requestAnimationFrame(step);
}
