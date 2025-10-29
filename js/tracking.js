document.addEventListener('DOMContentLoaded', function() {
    const trackingForm = document.getElementById('trackingForm');
    const trackingResult = document.getElementById('trackingResult');

    // Menggunakan dataPengiriman dari data.js
    trackingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const doNumber = document.getElementById('doNumber').value.trim();
        
        // Simulasi loading
        const btn = trackingForm.querySelector('button');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="bi bi-arrow-repeat"></i> Mencari...';
        btn.disabled = true;
        
        setTimeout(() => {
            const shipment = dataPengiriman.find(item => item.doNumber === doNumber);
            if (shipment) {
                updateTrackingResult(shipment);
                trackingResult.classList.remove('hidden');
            } else {
                alert('Nomor DO tidak ditemukan. Coba: DO-2025102701, DO-2025102702, atau DO-2025102703');
            }
            
            btn.innerHTML = originalText;
            btn.disabled = false;
        }, 1000);
    });

    function updateTrackingResult(data) {
        // Update DO number
        document.querySelector('.do-number').textContent = data.doNumber;
        
        // Update status
        const statusPill = document.querySelector('.status-pill');
        statusPill.className = `status-pill ${data.status}`;
        statusPill.innerHTML = `<i class="bi bi-check-circle-fill"></i>${data.statusText}`;
        
        // Update customer info
        document.querySelector('.name').textContent = data.customer.name;
        document.querySelector('.nim').textContent = `NIM: ${data.customer.nim}`;
        document.querySelector('.address').textContent = data.customer.address;
        
        // Update shipping details
        const detailRows = document.querySelectorAll('.detail-row strong');
        detailRows[0].textContent = data.shipping.courier;
        detailRows[1].textContent = data.shipping.receipt;
        detailRows[2].textContent = data.shipping.date;
        detailRows[3].textContent = data.shipping.type;
        detailRows[4].textContent = data.shipping.cost;
        
        // Update timeline
        const timeline = document.querySelector('.timeline');
        timeline.innerHTML = data.timeline.map(item => `
            <div class="timeline-item complete">
                <div class="timeline-icon">
                    <i class="bi ${item.icon}"></i>
                </div>
                <div class="timeline-content">
                    <h5>${item.title}</h5>
                    <p>${item.desc}</p>
                    <small>${item.time}</small>
                </div>
            </div>
        `).join('');
    }
});