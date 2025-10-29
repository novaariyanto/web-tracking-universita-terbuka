// Data dummy telah didefinisikan di data.js sebagai dataBahanAjar

document.addEventListener('DOMContentLoaded', function() {
    const stockTableBody = document.getElementById('stockTableBody');
    const searchInput = document.getElementById('searchInput');
    const modal = document.getElementById('stockModal');
    const stockForm = document.getElementById('stockForm');
    const btnTambah = document.getElementById('btnTambah');
    const btnCloseModal = document.getElementById('btnCloseModal');
    const btnCancel = document.getElementById('btnCancel');
    
    // Fungsi untuk menampilkan data
    function renderTable(data = dataBahanAjar) {
        stockTableBody.innerHTML = data.map(item => `
            <tr>
                <td>${item.id}</td>
                <td>${item.kode}</td>
                <td>${item.nama}</td>
                <td>${item.kategori}</td>
                <td>${item.stok.toLocaleString()}</td>
                <td>${item.minimum.toLocaleString()}</td>
                <td>Rp ${item.harga.toLocaleString()}</td>
                <td>
                    <span class="status-pill ${getStatusClass(item.status)}">
                        ${item.status}
                    </span>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-icon-small edit" onclick="editItem('${item.id}')" title="Edit">
                            <i class="bi bi-pencil-square"></i>
                        </button>
                        <button class="btn-icon-small delete" onclick="deleteItem('${item.id}')" title="Hapus">
                            <i class="bi bi-trash3"></i>
                        </button>
                    </div>
                </td>
            </tr>
        `).join('');
    }

    // Helper untuk menentukan class status
    function getStatusClass(status) {
        switch(status) {
            case 'Tersedia': return 'status-available';
            case 'Hampir Habis': return 'status-low';
            case 'Perlu Restock': return 'status-restock';
            default: return '';
        }
    }

    // Fungsi pencarian
    searchInput.addEventListener('input', function(e) {
        const searchTerm = e.target.value.toLowerCase();
        const filteredData = dataBahanAjar.filter(item => 
            item.nama.toLowerCase().includes(searchTerm) ||
            item.kode.toLowerCase().includes(searchTerm) ||
            item.kategori.toLowerCase().includes(searchTerm)
        );
        renderTable(filteredData);
    });

    // Modal handlers
    btnTambah.addEventListener('click', () => {
        stockForm.reset();
        modal.classList.add('show');
    });

    [btnCloseModal, btnCancel].forEach(btn => {
        btn.addEventListener('click', () => {
            modal.classList.remove('show');
        });
    });

    // Form submission
    stockForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const newItem = {
            id: 'BA' + (dataBahanAjar.length + 1).toString().padStart(3, '0'),
            kode: document.getElementById('kode').value,
            nama: document.getElementById('nama').value,
            kategori: document.getElementById('kategori').value,
            stok: parseInt(document.getElementById('stok').value),
            minimum: parseInt(document.getElementById('minimum').value),
            harga: parseInt(document.getElementById('harga').value),
            status: 'Tersedia'
        };

        // Update status berdasarkan stok
        if (newItem.stok <= newItem.minimum) {
            newItem.status = 'Perlu Restock';
        } else if (newItem.stok <= newItem.minimum * 1.2) {
            newItem.status = 'Hampir Habis';
        }

        dataBahanAjar.push(newItem);
        renderTable();
        modal.classList.remove('show');
        
        // Notifikasi sukses
        alert('Data bahan ajar berhasil ditambahkan!');
    });

    // Edit handler (didefinisikan di window scope agar bisa diakses dari HTML)
    window.editItem = function(id) {
        const item = dataBahanAjar.find(x => x.id === id);
        if (!item) return;

        document.getElementById('kode').value = item.kode;
        document.getElementById('nama').value = item.nama;
        document.getElementById('kategori').value = item.kategori;
        document.getElementById('stok').value = item.stok;
        document.getElementById('minimum').value = item.minimum;
        document.getElementById('harga').value = item.harga;

        modal.classList.add('show');
    };

    // Delete handler
    window.deleteItem = function(id) {
        if (confirm('Apakah Anda yakin ingin menghapus bahan ajar ini?')) {
            const index = dataBahanAjar.findIndex(x => x.id === id);
            if (index > -1) {
                dataBahanAjar.splice(index, 1);
                renderTable();
                alert('Data bahan ajar berhasil dihapus!');
            }
        }
    };

    // Update statistics
    function updateStats() {
        const totalItems = dataBahanAjar.length;
        const availableItems = dataBahanAjar.filter(item => item.status === 'Tersedia').length;
        const lowItems = dataBahanAjar.filter(item => item.status === 'Hampir Habis').length;
        const restockItems = dataBahanAjar.filter(item => item.status === 'Perlu Restock').length;

        document.getElementById('totalItems').textContent = totalItems;
        document.getElementById('availableItems').textContent = availableItems;
        document.getElementById('lowItems').textContent = lowItems;
        document.getElementById('restockItems').textContent = restockItems;
    }

    // Initial render
    renderTable();
    updateStats();
});