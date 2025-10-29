document.addEventListener('DOMContentLoaded', function() {
    // Greeting berdasarkan waktu
    function updateGreeting() {
        const hour = new Date().getHours();
        let greeting = '';
        
        if (hour >= 3 && hour < 11) greeting = 'Selamat pagi';
        else if (hour >= 11 && hour < 15) greeting = 'Selamat siang';
        else if (hour >= 15 && hour < 18) greeting = 'Selamat sore';
        else greeting = 'Selamat malam';
        
        document.getElementById('greetingText').textContent = greeting + ', Admin';
    }
    updateGreeting();
    setInterval(updateGreeting, 60000);

    // Toggle sidebar di mobile
    const sidebarToggle = document.getElementById('sidebarToggle');
    const wrapper = document.querySelector('.wrapper');
    
    sidebarToggle?.addEventListener('click', () => {
        wrapper.classList.toggle('sidebar-open');
    });

    // Toggle submenu
    document.querySelectorAll('.submenu-toggle').forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const menuItem = toggle.closest('.has-submenu');
            menuItem.classList.toggle('open');
        });
    });

    // Update statistik dari dataPengiriman
    const totalPengiriman = dataPengiriman.length;
    const totalTerkirim = dataPengiriman.filter(item => item.status === "success").length;
    const totalProses = dataPengiriman.filter(item => item.status === "warning").length;
    const totalMasalah = dataPengiriman.filter(item => item.status === "danger").length;
    
    const statValues = document.querySelectorAll('.stat-value');
    const statChanges = document.querySelectorAll('.stat-change');
    
    if (statValues.length >= 4) {
        statValues[0].textContent = totalPengiriman.toLocaleString();
        statValues[1].textContent = totalTerkirim.toLocaleString();
        statValues[2].textContent = totalProses.toLocaleString();
        statValues[3].textContent = totalMasalah.toLocaleString();

        statChanges[0].innerHTML = `<i class="bi bi-arrow-up"></i> +10% dari bulan lalu`;
        statChanges[1].innerHTML = `<i class="bi bi-arrow-up"></i> ${((totalTerkirim/totalPengiriman)*100).toFixed(1)}% sukses`;
        statChanges[2].innerHTML = `<i class="bi bi-dash"></i> ${totalProses > 5 ? "Perlu perhatian" : "Normal"}`;
        statChanges[3].innerHTML = `<i class="bi bi-arrow-down"></i> ${totalMasalah > 0 ? "Perlu perhatian" : "Normal"}`;
    }

    // Update pengiriman terbaru dari dataPengiriman
    const shipmentItems = document.querySelector('.shipment-items');
    if (shipmentItems) {
        shipmentItems.innerHTML = dataPengiriman.map(item => `
            <div class="shipment-item">
                <div class="status-badge ${item.status}">${item.statusText}</div>
                <h4>${item.doNumber}</h4>
                <p>${item.customer.name} - ${item.customer.bahanAjar}</p>
                <small>${item.shipping.from} → ${item.shipping.to} • ${item.shipping.date}</small>
            </div>
        `).join('');
    }

    // Chart stok dari dataBahanAjar
    const ctx = document.getElementById('stockChart');
    if (ctx && window.dataBahanAjar) {
        // Sort data berdasarkan persentase stok dari terendah ke tertinggi
        const sortedData = [...dataBahanAjar].sort((a, b) => {
            const percA = (a.stok - a.minimum) / a.minimum;
            const percB = (b.stok - b.minimum) / b.minimum;
            return percA - percB;
        });
        
        // Ambil 5 item untuk tampilan yang lebih baik
        const stokData = sortedData.slice(0, 5).map(item => ({
            nama: item.nama.length > 20 ? item.nama.substring(0, 17) + '...' : item.nama,
            stok: item.stok,
            minimum: item.minimum,
            status: item.status,
            persentase: ((item.stok - item.minimum) / item.minimum * 100).toFixed(0)
        }));

        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: stokData.map(item => item.nama),
                datasets: [{
                    label: 'Stok Saat Ini',
                    data: stokData.map(item => item.stok),
                    backgroundColor: stokData.map(item => {
                        if (item.stok <= item.minimum) return 'rgba(239, 68, 68, 0.8)';  // Merah
                        if (item.stok <= item.minimum * 1.5) return 'rgba(234, 179, 8, 0.8)';  // Kuning
                        return 'rgba(34, 197, 94, 0.8)';  // Hijau
                    }),
                    borderWidth: 0,
                    borderRadius: 6,
                    barThickness: 20,
                }, {
                    label: 'Batas Minimum',
                    data: stokData.map(item => item.minimum),
                    type: 'line',
                    borderColor: 'rgba(239, 68, 68, 0.5)',
                    borderDash: [5, 5],
                    borderWidth: 2,
                    pointStyle: 'dash',
                    pointBorderColor: 'rgba(239, 68, 68, 0.8)',
                    pointBackgroundColor: '#fff',
                    fill: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top',
                        align: 'end',
                        labels: {
                            usePointStyle: true,
                            padding: 15,
                            boxWidth: 8,
                            font: {
                                size: 11
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(255, 255, 255, 0.95)',
                        titleColor: '#1f2937',
                        bodyColor: '#1f2937',
                        borderColor: '#e5e7eb',
                        borderWidth: 1,
                        padding: 12,
                        displayColors: false,
                        callbacks: {
                            title: function(tooltipItems) {
                                return tooltipItems[0].label;
                            },
                            label: function(context) {
                                const item = stokData[context.dataIndex];
                                if (context.datasetIndex === 0) {
                                    const status = item.persentase > 50 ? '✅ Stok Aman' :
                                                 item.persentase > 0 ? '⚠️ Perlu Perhatian' :
                                                 '❌ Perlu Restock';
                                    return [
                                        `Stok Saat Ini: ${item.stok.toLocaleString()} unit`,
                                        `Status: ${status}`,
                                        `${item.persentase}% di atas minimum`
                                    ];
                                }
                                return `Batas Minimum: ${item.minimum.toLocaleString()} unit`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            display: true,
                            color: 'rgba(229, 231, 235, 0.4)',
                            drawBorder: false
                        },
                        border: {
                            display: false
                        },
                        ticks: {
                            padding: 8,
                            color: '#6b7280',
                            font: {
                                size: 11
                            }
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        border: {
                            display: false
                        },
                        ticks: {
                            padding: 8,
                            color: '#6b7280',
                            font: {
                                size: 11
                            }
                        }
                    }
                },
                layout: {
                    padding: {
                        top: 10,
                        right: 15,
                        bottom: 10,
                        left: 15
                    }
                }
            }
        });
    }
});