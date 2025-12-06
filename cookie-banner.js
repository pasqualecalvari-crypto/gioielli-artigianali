/**
 * COOKIE BANNER GDPR - Gioielli Artigianali
 * Compliant con normativa EU
 */

(function() {
    'use strict';
    
    // Configurazione
    const CONFIG = {
        cookieName: 'gdpr_consent',
        cookieExpiry: 365, // giorni
        bannerId: 'cookieBanner',
        privacyUrl: '/pages/privacy.html',
        cookiePolicyUrl: '/pages/cookies.html'
    };

    // CSS del banner (inline per non dipendere da file esterni)
    const bannerStyles = `
        #cookieBanner {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            background: linear-gradient(135deg, #2c2c2c 0%, #1a1a1a 100%);
            color: #ffffff;
            padding: 25px 20px;
            box-shadow: 0 -5px 30px rgba(0,0,0,0.3);
            z-index: 999999;
            transform: translateY(100%);
            transition: transform 0.4s ease-in-out;
            font-family: Arial, sans-serif;
        }
        #cookieBanner.show {
            transform: translateY(0);
        }
        .cookie-container {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 25px;
            flex-wrap: wrap;
        }
        .cookie-text {
            flex: 1;
            min-width: 300px;
        }
        .cookie-text h3 {
            margin: 0 0 10px 0;
            font-size: 1.3rem;
            color: #D4AF37;
        }
        .cookie-text p {
            margin: 0;
            font-size: 0.95rem;
            line-height: 1.6;
            color: #e0e0e0;
        }
        .cookie-text a {
            color: #D4AF37;
            text-decoration: underline;
        }
        .cookie-buttons {
            display: flex;
            gap: 12px;
            flex-wrap: wrap;
        }
        .cookie-btn {
            padding: 12px 25px;
            border: none;
            border-radius: 5px;
            font-weight: 600;
            font-size: 0.95rem;
            cursor: pointer;
            transition: all 0.3s;
            white-space: nowrap;
        }
        .cookie-btn-accept {
            background: #28a745;
            color: white;
        }
        .cookie-btn-accept:hover {
            background: #218838;
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(40,167,69,0.3);
        }
        .cookie-btn-reject {
            background: #6c757d;
            color: white;
        }
        .cookie-btn-reject:hover {
            background: #5a6268;
        }
        .cookie-btn-customize {
            background: transparent;
            color: #D4AF37;
            border: 2px solid #D4AF37;
        }
        .cookie-btn-customize:hover {
            background: #D4AF37;
            color: #1a1a1a;
        }
        @media (max-width: 768px) {
            .cookie-container {
                flex-direction: column;
                text-align: center;
            }
            .cookie-buttons {
                width: 100%;
                justify-content: center;
            }
            .cookie-btn {
                flex: 1;
                min-width: 120px;
            }
        }
    `;

    // Funzioni Cookie
    function setCookie(name, value, days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        document.cookie = name + "=" + value + ";expires=" + date.toUTCString() + ";path=/";
    }

    function getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');
        for(let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    }

    function createBanner() {
        // Aggiungi CSS
        const style = document.createElement('style');
        style.textContent = bannerStyles;
        document.head.appendChild(style);

        // Crea HTML banner
        const banner = document.createElement('div');
        banner.id = CONFIG.bannerId;
        banner.innerHTML = `
            <div class="cookie-container">
                <div class="cookie-text">
                    <h3>🍪 Utilizzo dei Cookie</h3>
                    <p>
                        Questo sito utilizza cookie tecnici e, previo tuo consenso, cookie di profilazione per 
                        migliorare l'esperienza di navigazione. 
                        <a href="${CONFIG.privacyUrl}" target="_blank">Privacy Policy</a> | 
                        <a href="${CONFIG.cookiePolicyUrl}" target="_blank">Cookie Policy</a>
                    </p>
                </div>
                <div class="cookie-buttons">
                    <button class="cookie-btn cookie-btn-accept" onclick="acceptCookies()">
                        ✓ Accetta Tutti
                    </button>
                    <button class="cookie-btn cookie-btn-reject" onclick="rejectCookies()">
                        ✕ Solo Necessari
                    </button>
                    <button class="cookie-btn cookie-btn-customize" onclick="customizeCookies()">
                        ⚙ Personalizza
                    </button>
                </div>
            </div>
        `;
        document.body.appendChild(banner);

        // Mostra banner con animazione
        setTimeout(() => {
            banner.classList.add('show');
        }, 500);
    }

    function hideBanner() {
        const banner = document.getElementById(CONFIG.bannerId);
        if (banner) {
            banner.classList.remove('show');
            setTimeout(() => {
                banner.remove();
            }, 400);
        }
    }

    // Funzioni pubbliche (esposte globalmente)
    window.acceptCookies = function() {
        setCookie(CONFIG.cookieName, 'all', CONFIG.cookieExpiry);
        hideBanner();
        
        // Abilita tracking (Google Analytics, Facebook Pixel, etc.)
        enableTracking();
        
        console.log('✅ Cookie: Tutti i cookie accettati');
    };

    window.rejectCookies = function() {
        setCookie(CONFIG.cookieName, 'necessary', CONFIG.cookieExpiry);
        hideBanner();
        
        console.log('✅ Cookie: Solo cookie necessari');
    };

    window.customizeCookies = function() {
        // Reindirizza a pagina cookie per personalizzazione dettagliata
        window.location.href = CONFIG.cookiePolicyUrl;
    };

    function enableTracking() {
        // Google Analytics (sostituisci GA_MEASUREMENT_ID)
        if (window.gtag) {
            gtag('consent', 'update', {
                'analytics_storage': 'granted',
                'ad_storage': 'granted'
            });
        }

        // Facebook Pixel (sostituisci PIXEL_ID)
        if (window.fbq) {
            fbq('consent', 'grant');
        }

        console.log('📊 Tracking abilitato');
    }

    // Inizializzazione
    function init() {
        const consent = getCookie(CONFIG.cookieName);
        
        if (!consent) {
            // Nessun consenso salvato, mostra banner
            createBanner();
        } else if (consent === 'all') {
            // Consenso completo già dato, abilita tracking
            enableTracking();
        }
        // Se consent === 'necessary', non fare nulla (solo cookie tecnici)
    }

    // Avvia quando DOM è pronto
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
