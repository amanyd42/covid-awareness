// frontend/js/main.js

document.addEventListener('DOMContentLoaded', async () => {
    // ── Load Stats Strip ─────────────────────────────
    const summary = await api.get('/stats/summary');
    if (summary.success && summary.data) {
        const d = summary.data;
        document.getElementById('totalCases').textContent  = formatNumber(d.total_cases);
        document.getElementById('activeCases').textContent = formatNumber(d.active_cases);
        document.getElementById('recovered').textContent   = formatNumber(d.recovered);
        document.getElementById('deaths').textContent      = formatNumber(d.deaths);
        document.getElementById('vaccinated').textContent  = formatNumber(d.vaccinated);
        document.querySelectorAll('.stat-card-mini').forEach(c => c.classList.remove('loading-pulse'));
    } else {
        // Fallback demo data
        document.getElementById('totalCases').textContent  = '4.47 Cr';
        document.getElementById('activeCases').textContent = '49K';
        document.getElementById('recovered').textContent   = '4.42 Cr';
        document.getElementById('deaths').textContent      = '49K';
        document.getElementById('vaccinated').textContent  = '5.35 Cr';
    }

    // ── Load Tips ─────────────────────────────────────
    const tips = await api.get('/tips');
    const grid = document.getElementById('tipsGrid');
    if (tips.success && tips.data.length > 0) {
        grid.innerHTML = '';
        tips.data.slice(0, 3).forEach(tip => {
            const catClass = 'cat-' + tip.category.replace(' ', '');
            grid.innerHTML += `
            <div class="tip-card">
                <span class="tip-category ${catClass}">${tip.category}</span>
                <h4>${tip.title}</h4>
                <p>${tip.content.substring(0, 130)}...</p>
            </div>`;
        });
    } else {
        // Fallback demo tips
        const demoTips = [
            { category: 'Prevention', title: 'Wear Your Mask Correctly', content: 'Always wear a mask that covers both nose and mouth. N95 masks offer better protection. Avoid touching the mask while wearing it.' },
            { category: 'Vaccination', title: 'Get Vaccinated Today', content: 'COVID-19 vaccines are safe and effective. They reduce the risk of severe illness and hospitalization significantly.' },
            { category: 'Mental Health', title: 'Take Care of Your Mental Health', content: 'The pandemic can cause anxiety and stress. Stay connected with loved ones, follow a routine, and seek help if needed.' }
        ];
        grid.innerHTML = '';
        demoTips.forEach(tip => {
            grid.innerHTML += `
            <div class="tip-card">
                <span class="tip-category cat-${tip.category}">${tip.category}</span>
                <h4>${tip.title}</h4>
                <p>${tip.content}</p>
            </div>`;
        });
    }

    // ── Navbar scroll effect ──────────────────────────
    window.addEventListener('scroll', () => {
        const nb = document.getElementById('navbar');
        if (nb) nb.style.background = window.scrollY > 50
            ? 'rgba(10,15,30,0.97)'
            : 'rgba(10,15,30,0.85)';
    });
});
