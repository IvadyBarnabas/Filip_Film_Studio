// Small script to power modal video previews and mobile menu
const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();

const thumbs = document.querySelectorAll('.thumb');
const modal = document.getElementById('videoModal');
const iframe = document.getElementById('modalIframe');
const closeBtn = document.getElementById('closeModal');
const menuToggle = document.getElementById('menuToggle');

// Only attach thumbnail listeners if thumbs exist
if(thumbs && thumbs.length){
    thumbs.forEach(t=>{
        t.addEventListener('click', ()=>{
            const id = t.dataset.video;
            if(!id) return;
            if(iframe) iframe.src = `https://www.youtube.com/embed/${id}?rel=0&autoplay=1`;
            if(modal) modal.style.display = 'flex';
        });
    });
}

if(closeBtn){
    closeBtn.addEventListener('click', ()=>{
        if(iframe) iframe.src = '';
        if(modal) modal.style.display = 'none';
    });
}

if(modal){
    modal.addEventListener('click', (e)=>{
        if(e.target === modal){
            if(iframe) iframe.src='';
            modal.style.display='none';
        }
    });
}

// mobile menu simple toggle
if(menuToggle){
    menuToggle.addEventListener('click', ()=>{
        const nav = document.querySelector('.main-nav');
        if(!nav) return;
        nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    });
}

// Simple shop flow: navigate to checkout page with query params
(function(){
    const buyForm = document.getElementById('buyForm');
    if(buyForm){
        const goToCheckout = document.getElementById('goToCheckout');
        function gather(){
            const fmt = buyForm.querySelector('input[name="format"]:checked');
            const ship = buyForm.querySelector('input[name="shipping"]:checked');
            const qty = buyForm.querySelector('input[name="qty"]').value || 1;
            return {
                format: fmt ? fmt.value : 'hard',
                price: fmt ? fmt.dataset.price : 5990,
                shipping: ship ? ship.value : 'standard',
                shipCost: ship ? ship.dataset.cost : 990,
                qty
            };
        }
        if(goToCheckout){
            goToCheckout.addEventListener('click', ()=>{
                const d = gather();
                const qs = new URLSearchParams(d).toString();
                window.location.href = 'checkout.html?' + qs;
            });
        }
    }

    // Handle checkout form on checkout.html
    const checkoutForm = document.getElementById('checkoutForm');
    if(checkoutForm){
        // prefill from query
        const params = new URLSearchParams(window.location.search);
        const format = params.get('format');
        const shipping = params.get('shipping');
        const qty = params.get('qty');
        if(format){
            const f = checkoutForm.querySelector(`input[name="format"][value="${format}"]`);
            if(f) f.checked = true;
        }
        if(shipping){
            const s = checkoutForm.querySelector(`input[name="shipping"][value="${shipping}"]`);
            if(s) s.checked = true;
        }
        if(qty){
            const q = checkoutForm.querySelector('input[name="qty"]'); if(q) q.value = qty;
        }

        const result = document.getElementById('checkoutResult');
        function formatFt(n){ return Number(n).toLocaleString('hu-HU') + ' Ft'; }
        function updateSummary(){
            const f = checkoutForm.querySelector('input[name="format"]:checked');
            const s = checkoutForm.querySelector('input[name="shipping"]:checked');
            const q = Number(checkoutForm.querySelector('input[name="qty"]').value || 1);
            const base = f ? Number(f.dataset.price) * q : 0;
            const ship = (f && f.value === 'digital') ? 0 : (s ? Number(s.dataset.cost) : 0);
            const total = base + ship;
            // show small summary at top
            const top = document.querySelector('.hero .lead');
            if(top) top.textContent = `Választott: ${f.value} × ${q} — Összesen: ${formatFt(total)}`;
            return { base, ship, total };
        }
        checkoutForm.addEventListener('change', updateSummary);
        updateSummary();

        checkoutForm.addEventListener('submit', (e)=>{
            e.preventDefault();
            result.textContent = 'Fizetés feldolgozása...';
            setTimeout(()=>{
                result.textContent = '';
                alert('Sikeres fizetés! Köszönjük a rendelést.');
                // if digital, trigger download
                const f = checkoutForm.querySelector('input[name="format"]:checked');
                if(f && f.value === 'digital'){
                    const a = document.createElement('a'); a.href = 'The-Hangman-Sample.pdf'; a.download='The-Hangman.pdf'; document.body.appendChild(a); a.click(); a.remove();
                }
                checkoutForm.reset();
                window.location.href = 'hangman.html';
            },1200);
        });
    }
})();
