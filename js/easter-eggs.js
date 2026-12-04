/**
 * easter-eggs.js - 5 interaktive, smartphone-taugliche Geheimnisse
 * 1. egg-corner  : Geheimes Eselsohr auf Seite 1
 * 2. egg-pin     : "Fang 5 fliegende Herzen!" Mini-Spiel beim glitzernden Washi-Tape
 * 3. egg-scratch : Echtes goldenes Rubbellos auf Seite 4
 * 4. egg-quiz    : Alle Fragen im Wir-zwei-Quiz richtig beantwortet
 * 5. egg-vault   : 4-stelliger Zahlenschloss-Tresor (26122021) über das rote 24-Siegel
 */

(function (window) {
  'use strict';

  var scratchInitialized = false;
  var scratchRevealed = false;
  var catchGameTimer = null;

  var EasterEggs = {
    init: function () {
      this.bindTriggers();
      this.initVaultModal();
      this.initScratchCard();
      this.updateCounterBadge();
    },

    isTimeUnlocked: function () {
      return !(window.AdventApp && typeof window.AdventApp.isTimeUnlocked === 'function' && !window.AdventApp.isTimeUnlocked());
    },

    bindTriggers: function () {
      var self = this;

      // Klick auf den Easter-Egg-Badge im Header -> öffnet Übersicht
      var badgeBtn = document.getElementById('easter-egg-badge');
      if (badgeBtn) {
        badgeBtn.addEventListener('click', function () {
          self.openEggModal();
        });
      }

      // Event-Delegation für Klick-Trigger
      document.addEventListener('click', function (e) {
        // Eselsohr / Papierecke (Geheimnis #1)
        var cornerTarget = e.target.closest('[data-egg-trigger="egg-corner"]');
        if (cornerTarget) {
          e.preventDefault();
          if (!self.isTimeUnlocked()) return;
          self.triggerCornerSecret(cornerTarget);
          return;
        }

        // Glitzerndes Washi-Tape -> Mini-Spiel starten (Geheimnis #2)
        var pinTarget = e.target.closest('[data-egg-trigger="egg-pin"]');
        if (pinTarget) {
          e.preventDefault();
          if (!self.isTimeUnlocked()) return;
          self.startHeartCatchGame();
          return;
        }

        // Rotes 24-Siegel im Header -> Tresor öffnen (Geheimnis #5)
        var vaultTarget = e.target.closest('[data-egg-trigger="egg-vault"]');
        if (vaultTarget) {
          e.preventDefault();
          if (!self.isTimeUnlocked()) return;
          self.openVaultModal();
        }
      });
    },

    // =========================================================================
    // Geheimnis #1: Eselsohr auf Seite 1
    // =========================================================================
    triggerCornerSecret: function (cornerEl) {
      if (cornerEl) {
        cornerEl.classList.add('is-peeled');
      }
      if (window.AdventApp && window.AdventApp.sound) {
        window.AdventApp.sound.playSealBreak();
      }
      this.triggerEgg('egg-corner');

      setTimeout(function () {
        var secretModal = document.getElementById('secret-corner-modal');
        if (secretModal) {
          secretModal.classList.add('is-open');
        }
      }, 350);
    },

    // =========================================================================
    // Geheimnis #2: Mini-Spiel "Fang 5 fliegende Herzen!"
    // =========================================================================
    startHeartCatchGame: function () {
      var self = this;
      var overlay = document.getElementById('heart-catch-overlay');
      var stage = document.getElementById('heart-catch-stage');
      var scoreEl = document.getElementById('heart-catch-score');
      var closeBtn = document.getElementById('heart-catch-close');
      if (!overlay || !stage) return;

      if (catchGameTimer) {
        clearInterval(catchGameTimer);
        catchGameTimer = null;
      }

      var caught = 0;
      var target = 5;
      stage.innerHTML = '';
      if (scoreEl) scoreEl.textContent = '0 / ' + target;
      overlay.classList.add('is-active');

      function stopGame() {
        if (catchGameTimer) {
          clearInterval(catchGameTimer);
          catchGameTimer = null;
        }
        overlay.classList.remove('is-active');
        stage.innerHTML = '';
      }

      if (closeBtn) {
        closeBtn.onclick = stopGame;
      }

      function spawnHeart() {
        if (!overlay.classList.contains('is-active')) return;
        var heart = document.createElement('button');
        heart.type = 'button';
        heart.className = 'catchable-heart';
        var icons = ['💖', '💘', '❤️', '💝', '💕'];
        heart.textContent = icons[Math.floor(Math.random() * icons.length)];

        var leftPct = 10 + Math.random() * 76;
        var duration = 2600 + Math.random() * 1400;
        heart.style.left = leftPct + '%';
        heart.style.animationDuration = duration + 'ms';

        function catchIt(e) {
          e.preventDefault();
          e.stopPropagation();
          if (heart.dataset.caught) return;
          heart.dataset.caught = '1';
          heart.classList.add('is-caught');

          caught++;
          if (scoreEl) scoreEl.textContent = caught + ' / ' + target;
          if (window.AdventApp && window.AdventApp.sound) {
            window.AdventApp.sound.playTick();
          }

          setTimeout(function () {
            if (heart.parentNode) heart.parentNode.removeChild(heart);
          }, 220);

          if (caught >= target) {
            setTimeout(function () {
              stopGame();
              self.triggerEgg('egg-pin');
            }, 250);
          }
        }

        heart.addEventListener('touchstart', catchIt, { passive: false });
        heart.addEventListener('mousedown', catchIt);

        stage.appendChild(heart);

        setTimeout(function () {
          if (heart.parentNode) heart.parentNode.removeChild(heart);
        }, duration + 100);
      }

      spawnHeart();
      spawnHeart();
      catchGameTimer = setInterval(spawnHeart, 550);
    },

    // =========================================================================
    // Geheimnis #3: Goldenes Rubbellos auf Seite 4
    // =========================================================================
    initScratchCard: function () {
      var self = this;
      var canvas = document.getElementById('scratch-canvas');
      if (!canvas) return;

      if (window.AdventStorage.isEasterEggDiscovered('egg-scratch')) {
        scratchRevealed = true;
        canvas.classList.add('is-revealed');
        return;
      }

      this.drawScratchFoil(canvas);

      if (scratchInitialized) return;
      scratchInitialized = true;

      var ctx = canvas.getContext('2d');
      var isDrawing = false;
      var checkCounter = 0;

      function getPos(clientX, clientY) {
        var rect = canvas.getBoundingClientRect();
        return {
          x: clientX - rect.left,
          y: clientY - rect.top
        };
      }

      function scratchAt(clientX, clientY) {
        if (scratchRevealed) return;
        var pos = getPos(clientX, clientY);
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, 20, 0, Math.PI * 2);
        ctx.fill();

        checkCounter++;
        if (checkCounter % 8 === 0) {
          checkScratchedPercent();
        }
      }

      function checkScratchedPercent() {
        if (scratchRevealed || canvas.width === 0 || canvas.height === 0) return;
        var imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        var transparent = 0;
        var total = imgData.length / 4;
        for (var i = 3; i < imgData.length; i += 16) {
          if (imgData[i] < 128) transparent++;
        }
        var ratio = transparent / (total / 4);
        if (ratio >= 0.42) {
          scratchRevealed = true;
          canvas.classList.add('is-revealed');
          self.triggerEgg('egg-scratch');
        }
      }

      canvas.addEventListener('touchstart', function (e) {
        if (scratchRevealed || e.touches.length !== 1) return;
        if (canvas.width === 0) self.drawScratchFoil(canvas);
        isDrawing = true;
        scratchAt(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });

      canvas.addEventListener('touchmove', function (e) {
        if (!isDrawing || scratchRevealed || e.touches.length !== 1) return;
        e.preventDefault();
        scratchAt(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: false });

      canvas.addEventListener('touchend', function () {
        isDrawing = false;
        checkScratchedPercent();
      });

      canvas.addEventListener('mousedown', function (e) {
        if (scratchRevealed) return;
        if (canvas.width === 0) self.drawScratchFoil(canvas);
        isDrawing = true;
        scratchAt(e.clientX, e.clientY);
      });

      window.addEventListener('mousemove', function (e) {
        if (!isDrawing || scratchRevealed) return;
        scratchAt(e.clientX, e.clientY);
      });

      window.addEventListener('mouseup', function () {
        if (isDrawing) {
          isDrawing = false;
          checkScratchedPercent();
        }
      });
    },

    drawScratchFoil: function (canvas) {
      if (!canvas || scratchRevealed) return;
      var parent = canvas.parentElement;
      if (!parent) return;
      var w = parent.clientWidth;
      var h = parent.clientHeight;
      if (w === 0 || h === 0) return;

      canvas.width = w;
      canvas.height = h;
      var ctx = canvas.getContext('2d');
      ctx.globalCompositeOperation = 'source-over';

      var grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#d4af37');
      grad.addColorStop(0.5, '#f6e27a');
      grad.addColorStop(1, '#b8860b');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = 'rgba(128, 19, 35, 0.78)';
      ctx.font = 'bold 15px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('✨ Hier freirubbeln ✨', w / 2, h / 2);
    },

    refreshScratchCard: function () {
      var canvas = document.getElementById('scratch-canvas');
      if (canvas && !scratchRevealed && canvas.width === 0) {
        this.drawScratchFoil(canvas);
      }
    },

    // =========================================================================
    // Geheimnis #5: Der geheime Heiligabend-Tresor (Code: 26122021)
    // =========================================================================
    vaultCode: '',

    initVaultModal: function () {
      var self = this;
      var modal = document.getElementById('vault-modal');
      if (!modal) return;

      var keys = modal.querySelectorAll('.vault-key');
      keys.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var digit = btn.getAttribute('data-digit');
          var action = btn.getAttribute('data-action');

          if (window.AdventApp && window.AdventApp.sound) {
            window.AdventApp.sound.playTick();
          }

          if (digit !== null) {
            if (self.vaultCode.length < 8) {
              self.vaultCode += digit;
              self.updateVaultDisplay();
            }
          } else if (action === 'clear') {
            self.vaultCode = self.vaultCode.slice(0, -1);
            self.updateVaultDisplay();
          } else if (action === 'ok') {
            self.checkVaultCode();
          }
        });
      });
    },

    openVaultModal: function () {
      this.vaultCode = '';
      this.updateVaultDisplay();
      var fb = document.getElementById('vault-feedback');
      if (fb) fb.textContent = '';
      var modal = document.getElementById('vault-modal');
      if (modal) modal.classList.add('is-open');
    },

    updateVaultDisplay: function () {
      var display = document.getElementById('vault-display');
      if (!display) return;
      var chars = [];
      for (var i = 0; i < 8; i++) {
        chars.push(this.vaultCode[i] !== undefined ? this.vaultCode[i] : '_');
      }
      display.textContent = chars.join(' ');
    },

    checkVaultCode: function () {
      var fb = document.getElementById('vault-feedback');
      var modal = document.getElementById('vault-modal');
      if (this.vaultCode === '26122021') {
        if (fb) {
          fb.textContent = '✨ Code richtig! Tresor geöffnet!';
          fb.style.color = '#1e6b34';
        }
        var self = this;
        setTimeout(function () {
          if (modal) modal.classList.remove('is-open');
          self.triggerEgg('egg-vault');
        }, 450);
      } else {
        if (fb) {
          fb.textContent = 'Fast! Tipp: Tag, Monat und Jahr (8 Ziffern: TTMMJJJJ)';
          fb.style.color = '#a82020';
        }
        this.vaultCode = '';
        this.updateVaultDisplay();
      }
    },

    // =========================================================================
    // Gemeinsame Auswertung, Toasts & Übersichts-Modal
    // =========================================================================
    getEggData: function (eggId) {
      var eggs = (window.ADVENT_CONFIG && window.ADVENT_CONFIG.easterEggs) || [];
      for (var i = 0; i < eggs.length; i++) {
        if (eggs[i].id === eggId) return eggs[i];
      }
      return null;
    },

    triggerEgg: function (eggId, onlyIfNew) {
      if (!this.isTimeUnlocked()) return;
      var eggData = this.getEggData(eggId);
      if (!eggData) return;

      var isNew = window.AdventStorage.unlockEasterEgg(eggId);
      if (onlyIfNew && !isNew) return;

      if (window.AdventApp && window.AdventApp.sound) {
        window.AdventApp.sound.playChime();
      }
      if (window.AdventApp && window.AdventApp.triggerHeartBurst) {
        window.AdventApp.triggerHeartBurst(45);
      }

      this.updateCounterBadge();
      this.showToast(eggData, isNew);

      var discovered = window.AdventStorage.getDiscoveredEasterEggs();
      var total = (window.ADVENT_CONFIG && window.ADVENT_CONFIG.easterEggs) ? window.ADVENT_CONFIG.easterEggs.length : 5;
      if (isNew && discovered.length >= total) {
        var self = this;
        setTimeout(function () {
          self.showAllDiscoveredCelebration();
        }, 1200);
      }
    },

    updateCounterBadge: function () {
      var badge = document.getElementById('easter-egg-badge');
      if (!badge) return;

      var discovered = window.AdventStorage.getDiscoveredEasterEggs();
      var total = (window.ADVENT_CONFIG && window.ADVENT_CONFIG.easterEggs) ? window.ADVENT_CONFIG.easterEggs.length : 5;

      var countEl = badge.querySelector('.badge-count');
      if (countEl) {
        countEl.textContent = discovered.length + '/' + total;
      }
      if (discovered.length >= total) {
        badge.classList.add('all-unlocked');
      }
    },

    showToast: function (eggData, isNew) {
      var container = document.getElementById('toast-container');
      if (!container) {
        container = document.createElement('div');
        container.id = 'toast-container';
        container.className = 'toast-container';
        document.body.appendChild(container);
      }

      var toast = document.createElement('div');
      toast.className = 'scrapbook-toast' + (isNew ? ' new-discovery' : ' already-known');
      toast.innerHTML =
        '<div class="toast-icon">' + eggData.icon + '</div>' +
        '<div class="toast-content">' +
        '<div class="toast-badge">' + (isNew ? '✨ Neues Geheimnis gelüftet!' : '🗝️ Bereits entdeckt') + '</div>' +
        '<h4 class="toast-title">' + eggData.title + '</h4>' +
        '<p class="toast-text">' + eggData.reward + '</p>' +
        '</div>' +
        '<button class="toast-close" aria-label="Schließen">&times;</button>';

      var closeBtn = toast.querySelector('.toast-close');
      closeBtn.addEventListener('click', function () {
        toast.classList.add('toast-hide');
        setTimeout(function () {
          if (toast.parentNode) toast.parentNode.removeChild(toast);
        }, 300);
      });

      container.appendChild(toast);

      setTimeout(function () {
        if (toast.parentNode) {
          toast.classList.add('toast-hide');
          setTimeout(function () {
            if (toast.parentNode) toast.parentNode.removeChild(toast);
          }, 300);
        }
      }, 6000);
    },

    openEggModal: function () {
      var discovered = window.AdventStorage.getDiscoveredEasterEggs();
      var allEggs = (window.ADVENT_CONFIG && window.ADVENT_CONFIG.easterEggs) || [];
      var modal = document.getElementById('easter-egg-modal');
      if (!modal) return;

      var listEl = modal.querySelector('.egg-list');
      if (listEl) {
        listEl.innerHTML = '';
        allEggs.forEach(function (egg, index) {
          var isFound = discovered.indexOf(egg.id) !== -1;
          var item = document.createElement('div');
          item.className = 'egg-list-item ' + (isFound ? 'found' : 'locked');
          item.innerHTML =
            '<div class="egg-item-icon">' + (isFound ? egg.icon : '🔒') + '</div>' +
            '<div class="egg-item-details">' +
            '<div class="egg-item-header">' +
            '<span class="egg-number">Geheimnis #' + (index + 1) + '</span>' +
            '<span class="egg-status-tag">' + (isFound ? 'Gelüftet' : 'Noch verborgen') + '</span>' +
            '</div>' +
            '<h4 class="egg-item-title">' + (isFound ? egg.title : 'Verstecktes Geheimnis...') + '</h4>' +
            '<p class="egg-item-desc">' + (isFound ? egg.reward : '💡 Hinweis: ' + egg.hint) + '</p>' +
            '</div>';
          listEl.appendChild(item);
        });
      }

      var progressText = modal.querySelector('.egg-modal-progress');
      if (progressText) {
        progressText.textContent = discovered.length + ' von ' + allEggs.length + ' Geheimnissen gefunden';
      }

      modal.classList.add('is-open');
    },

    showAllDiscoveredCelebration: function () {
      if (window.AdventApp && window.AdventApp.triggerHeartBurst) {
        window.AdventApp.triggerHeartBurst(150);
      }
      var modal = document.getElementById('all-eggs-modal');
      if (modal) {
        modal.classList.add('is-open');
      }
    }
  };

  window.AdventEasterEggs = EasterEggs;
})(window);
