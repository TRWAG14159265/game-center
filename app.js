/* Personal Arcade Hub — Links all 9 GitHub Pages Games with Live Shared High Scores & In-App Player */

(() => {
  const BASE_ORIGIN = 'https://trwag14159265.github.io';
  const STORAGE_FAVS = 'arcade_hub_favs_v1';
  const STORAGE_RECENT = 'arcade_hub_recent_v1';

  const GAMES = [
    {
      slug: 'bejeweled-web',
      title: '寶石迷陣',
      en: 'Bejeweled',
      emoji: '💎',
      desc: '經典三消＋60秒競速・超立方體連鎖',
      cat: 'puzzle',
      glow: 'rgba(56, 189, 248, 0.34)',
      iconBg: 'linear-gradient(135deg, #06b6d4, #6366f1, #ec4899)',
      readBest() {
        const c = Number(localStorage.getItem('bejeweled_best_classic_v1') || 0);
        const b = Number(localStorage.getItem('bejeweled_best_blitz_v1') || 0);
        return Math.max(c, b);
      }
    },
    {
      slug: 'suika-game',
      title: '合成大西瓜',
      en: 'Suika Game',
      emoji: '🍉',
      desc: '11 階可愛水果物理碰撞合成',
      cat: 'puzzle',
      glow: 'rgba(74, 222, 128, 0.32)',
      iconBg: 'linear-gradient(135deg, #22c55e, #f59e0b, #f43f5e)',
      readBest() {
        return Number(localStorage.getItem('suika_best_score_v1') || 0);
      }
    },
    {
      slug: 'bubble-shooter',
      title: '炫彩泡泡龍',
      en: 'Bubble Shooter',
      emoji: '🫧',
      desc: '霓虹反彈瞄準・整片雪崩掉落',
      cat: 'action',
      glow: 'rgba(192, 132, 252, 0.34)',
      iconBg: 'linear-gradient(135deg, #0ea5e9, #a855f7, #f43f5e)',
      readBest() {
        return Number(localStorage.getItem('bubble_shooter_best_v1') || 0);
      }
    },
    {
      slug: 'taiko-web',
      title: '祭典太鼓',
      en: 'Taiko Web',
      emoji: '🥁',
      desc: '雙指大太鼓・3 首原創曲＋自選 MP3',
      cat: 'rhythm',
      glow: 'rgba(244, 63, 94, 0.36)',
      iconBg: 'linear-gradient(135deg, #ef4444, #f97316, #fde047)',
      readBest() {
        let best = 0;
        try {
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && k.startsWith('taiko_best_v1_')) {
              const v = Number(localStorage.getItem(k) || 0);
              if (v > best) best = v;
            }
          }
        } catch (_) {}
        return best;
      }
    },
    {
      slug: 'zuma-web',
      title: '炫彩祖瑪',
      en: 'Zuma Temple',
      emoji: '🐸',
      desc: '神殿螺旋軌道・缺口回吸連鎖爆破',
      cat: 'action',
      glow: 'rgba(251, 191, 36, 0.34)',
      iconBg: 'linear-gradient(135deg, #10b981, #eab308, #d97706)',
      readBest() {
        return Number(localStorage.getItem('zuma_temple_best_v1') || 0);
      }
    },
    {
      slug: 'neon-breakout',
      title: '霓虹打磚塊',
      en: 'Neon Breakout',
      emoji: '🧱',
      desc: '三球分裂・烈焰穿透・雙管雷射砲',
      cat: 'action',
      glow: 'rgba(236, 72, 153, 0.34)',
      iconBg: 'linear-gradient(135deg, #38bdf8, #8b5cf6, #ec4899)',
      readBest() {
        return Number(localStorage.getItem('neon_breakout_best_v1') || 0);
      }
    },
    {
      slug: 'game-2048',
      title: '炫彩 2048',
      en: 'Neon 2048',
      emoji: '🔢',
      desc: '單手滑動合併・支援撤銷與自動存檔',
      cat: 'puzzle',
      glow: 'rgba(245, 158, 11, 0.34)',
      iconBg: 'linear-gradient(135deg, #f59e0b, #ec4899, #8b5cf6)',
      readBest() {
        return Number(localStorage.getItem('neon_2048_best_v1') || 0);
      }
    },
    {
      slug: 'jump-jump',
      title: '極光跳一跳',
      en: 'Aurora Jump',
      emoji: '🧊',
      desc: '單指蓄力 2.5D 立體跳躍・紅心連擊',
      cat: 'casual',
      glow: 'rgba(103, 232, 249, 0.34)',
      iconBg: 'linear-gradient(135deg, #06b6d4, #6366f1, #f472b6)',
      readBest() {
        return Number(localStorage.getItem('aurora_jump_best_v1') || 0);
      }
    },
    {
      slug: 'prism-stack',
      title: '稜鏡堆疊高塔',
      en: 'Prism Stack',
      emoji: '🌈',
      desc: '2.5D 彩虹積木・PERFECT 放大回血',
      cat: 'casual',
      glow: 'rgba(168, 85, 247, 0.36)',
      iconBg: 'linear-gradient(135deg, #6366f1, #ec4899, #fde047)',
      unit: '層',
      readBest() {
        return Number(localStorage.getItem('prism_stack_best_v1') || 0);
      }
    },
    {
      slug: 'pencil-sort',
      title: '彩色鉛筆分類',
      en: 'Pencil Sort',
      emoji: '✏️',
      desc: '療癒彩鉛歸類・無限關卡＋撤銷與加筆架',
      cat: 'puzzle',
      glow: 'rgba(251, 191, 36, 0.34)',
      iconBg: 'linear-gradient(135deg, #f59e0b, #f43f5e, #38bdf8)',
      prefix: 'LV.',
      readBest() {
        return Number(localStorage.getItem('pencil_sort_best_level_v1') || 0);
      }
    },
    {
      slug: 'block-blast',
      title: 'Block Blast!',
      en: 'Block Blast!',
      emoji: '🧩',
      desc: '8×8 拖曳方塊拼圖・十字爆破與全清大獎',
      cat: 'puzzle',
      glow: 'rgba(56, 189, 248, 0.36)',
      iconBg: 'linear-gradient(135deg, #f43f5e, #facc15, #38bdf8)',
      readBest() {
        return Number(localStorage.getItem('block_blast_best_v1') || 0);
      }
    },
    {
      slug: 'neon-tunnel-3d',
      title: '3D 霓虹隧道',
      en: 'Neon Tunnel 3D',
      emoji: '🚀',
      desc: 'WebGL GPU 真 3D 隧道・360° 繞壁與超光速護盾',
      cat: 'action',
      glow: 'rgba(103, 232, 249, 0.42)',
      iconBg: 'linear-gradient(135deg, #06b6d4, #8b5cf6, #ec4899)',
      readBest() {
        return Number(localStorage.getItem('neon_tunnel_3d_best_v1') || 0);
      }
    },
    {
      slug: 'hexa-sort',
      title: '六角排序',
      en: 'Hexa Sort',
      emoji: '⬡',
      desc: '2.5D 蜂巢 ASMR 翻飛合併・滿 10 片連鎖消除',
      cat: 'puzzle',
      glow: 'rgba(253, 224, 71, 0.36)',
      iconBg: 'linear-gradient(135deg, #38bdf8, #a855f7, #fde047)',
      prefix: 'LV.',
      readBest() {
        return Number(localStorage.getItem('hexa_sort_best_level_v1') || 0);
      }
    },
    {
      slug: 'helix-jump',
      title: '螺旋跳躍 3D',
      en: 'Helix Jump 3D',
      emoji: '🌀',
      desc: 'WebGL 真 3D 螺旋塔・單指旋轉與火球爆破',
      cat: 'casual',
      glow: 'rgba(251, 146, 60, 0.42)',
      iconBg: 'linear-gradient(135deg, #f59e0b, #f43f5e, #6366f1)',
      readBest() {
        return Number(localStorage.getItem('helix_jump_best_v1') || 0);
      }
    },
    {
      slug: 'city-bloxx',
      title: '摩天蓋大樓',
      en: 'City Bloxx',
      emoji: '🏙️',
      desc: '吊車擺盪精準堆疊・無盡高塔＋5×5 城市規劃',
      cat: 'casual',
      glow: 'rgba(56, 189, 248, 0.40)',
      iconBg: 'linear-gradient(135deg, #2563eb, #f43f5e, #facc15)',
      unit: '人',
      readBest() {
        return Number(localStorage.getItem('city_bloxx_best_v1') || 0);
      }
    },
    {
      slug: 'peg-solitaire',
      title: '孔明棋',
      en: 'Peg Solitaire',
      emoji: '🪵',
      desc: '兩百年經典單人棋・木盤玻璃珠與 4 種盤面',
      cat: 'puzzle',
      glow: 'rgba(217, 119, 6, 0.38)',
      iconBg: 'linear-gradient(135deg, #b45309, #0284c7, #f59e0b)',
      unit: '勝',
      readBest() {
        return Number(localStorage.getItem('peg_solitaire_wins_v1') || 0);
      }
    },
    {
      slug: 'parking-jam',
      title: '停車場移車',
      en: 'Parking Jam',
      emoji: '🚗',
      desc: '6×6 華容道移車脫困・最短路徑提示與無限關',
      cat: 'puzzle',
      glow: 'rgba(239, 68, 68, 0.38)',
      iconBg: 'linear-gradient(135deg, #ef4444, #f97316, #38bdf8)',
      prefix: 'LV.',
      readBest() {
        return Number(localStorage.getItem('parking_jam_best_level_v1') || 0);
      }
    },
    {
      slug: 'lights-out',
      title: '霓虹熄燈',
      en: 'Lights Out',
      emoji: '💡',
      desc: '經典十字翻轉邏輯・保證有解與即時提示',
      cat: 'puzzle',
      glow: 'rgba(56, 189, 248, 0.42)',
      iconBg: 'linear-gradient(135deg, #06b6d4, #6366f1, #fde047)',
      prefix: 'LV.',
      readBest() {
        return Number(localStorage.getItem('lights_out_best_level_v1') || 0);
      }
    },
    {
      slug: 'sokoban-web',
      title: '經典推箱子',
      en: 'Sokoban',
      emoji: '📦',
      desc: '20 道倉庫番空間推理・滑動＋方向鍵雙控',
      cat: 'puzzle',
      glow: 'rgba(245, 158, 11, 0.38)',
      iconBg: 'linear-gradient(135deg, #d97706, #10b981, #3b82f6)',
      prefix: 'LV.',
      readBest() {
        return Number(localStorage.getItem('sokoban_best_level_v1') || 0);
      }
    },
    {
      slug: 'flow-free',
      title: '彩色連線',
      en: 'Flow Free',
      emoji: '🌈',
      desc: '一筆畫不交叉連線・填滿 100% 盤面無限關',
      cat: 'puzzle',
      glow: 'rgba(192, 132, 252, 0.40)',
      iconBg: 'linear-gradient(135deg, #ef4444, #facc15, #38bdf8)',
      prefix: 'LV.',
      readBest() {
        return Number(localStorage.getItem('flow_free_best_level_v1') || 0);
      }
    },
    {
      slug: 'idiom-wordle',
      title: '成語接龍填字',
      en: 'Idiom Crossword',
      emoji: '📜',
      desc: '縱橫成語填字盤・點選下方候選字輕鬆接龍闖關',
      cat: 'puzzle',
      glow: 'rgba(234, 179, 8, 0.40)',
      iconBg: 'linear-gradient(135deg, #b91c1c, #d97706, #16a34a)',
      prefix: 'LV.',
      readBest() {
        return Number(localStorage.getItem('idiom_wordle_best_streak_v1') || 0);
      }
    },
    {
      slug: 'tank-battle',
      title: '彈道坦克競技場',
      en: 'Tank Battle',
      emoji: '🛡️',
      desc: '多段反彈彈道對決・雙邊獨立難度、隨機戰場與 Xbox 搖桿',
      cat: 'action',
      glow: 'rgba(255, 90, 54, 0.42)',
      iconBg: 'linear-gradient(135deg, #ff5a36, #f59e0b, #38bdf8)',
      unit: '勝',
      readBest() {
        return Number(localStorage.getItem('tank_battle_wins_v1') || 0);
      }
    },
    {
      slug: 'ballz-bounce',
      title: '百球狂彈消方塊',
      en: 'Ballz Bounce',
      emoji: '🔮',
      desc: '開局50球舒壓狂彈＋經典模式・雷射與炸彈連鎖',
      cat: 'casual',
      glow: 'rgba(103, 232, 249, 0.42)',
      iconBg: 'linear-gradient(135deg, #06b6d4, #8b5cf6, #ec4899)',
      unit: '回',
      readBest() {
        return Number(localStorage.getItem('ballz_bounce_best_v1') || 0);
      }
    },
    {
      slug: 'bullet-hell',
      title: '霓虹彈幕英雄',
      en: 'Bullet Hell Heroes',
      emoji: '⚡',
      desc: '5大關卡×5大Boss・8級超武火力、擦彈充能與全屏消彈',
      cat: 'action',
      glow: 'rgba(244, 63, 94, 0.44)',
      iconBg: 'linear-gradient(135deg, #f43f5e, #8b5cf6, #38bdf8)',
      readBest() {
        return Number(localStorage.getItem('bullet_hell_best_v1') || 0);
      }
    },
    {
      slug: 'neon-survivors',
      title: '霓虹倖存者',
      en: 'Neon Survivors',
      emoji: '⚔️',
      desc: '單指走位全自動割草・6大神裝超進化與無盡怪海',
      cat: 'action',
      glow: 'rgba(74, 222, 128, 0.42)',
      iconBg: 'linear-gradient(135deg, #10b981, #38bdf8, #f43f5e)',
      unit: '殺',
      readBest() {
        return Number(localStorage.getItem('neon_survivors_best_kills_v1') || 0);
      }
    }
  ];

  // DOM
  const gameGrid = document.getElementById('gameGrid');
  const filterBar = document.getElementById('filterBar');
  const emptyFav = document.getElementById('emptyFav');
  const recentSection = document.getElementById('recentSection');
  const recentRow = document.getElementById('recentRow');
  const btnRandom = document.getElementById('btnRandom');
  const btnRefresh = document.getElementById('btnRefresh');

  const playerModal = document.getElementById('playerModal');
  const btnBackHub = document.getElementById('btnBackHub');
  const playerTitle = document.getElementById('playerTitle');
  const btnOpenDirect = document.getElementById('btnOpenDirect');
  const gameFrame = document.getElementById('gameFrame');

  // State
  let activeCat = 'all';
  let favs = loadJson(STORAGE_FAVS, []);
  let recent = loadJson(STORAGE_RECENT, []);

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return fallback;
  }

  function saveJson(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch (_) {}
  }

  function gameUrl(slug) {
    return `${BASE_ORIGIN}/${slug}/`;
  }

  function toggleFav(slug) {
    if (favs.includes(slug)) favs = favs.filter((s) => s !== slug);
    else favs.push(slug);
    saveJson(STORAGE_FAVS, favs);
    render();
  }

  function recordRecent(slug) {
    recent = [slug, ...recent.filter((s) => s !== slug)].slice(0, 4);
    saveJson(STORAGE_RECENT, recent);
  }

  function openGame(game) {
    recordRecent(game.slug);
    const url = gameUrl(game.slug);
    playerTitle.textContent = `${game.emoji} ${game.title}`;
    btnOpenDirect.href = url;
    gameFrame.src = url;
    playerModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    if (window.location.hash !== `#${game.slug}`) {
      history.pushState({ slug: game.slug }, '', `#${game.slug}`);
    }
  }

  function closePlayer(fromPopState = false) {
    if (playerModal.classList.contains('hidden')) return;
    playerModal.classList.add('hidden');
    gameFrame.src = 'about:blank'; // stops audio cleanly
    document.body.style.overflow = '';
    if (!fromPopState && window.location.hash) {
      history.back();
    }
    render(); // refresh live high scores from localStorage!
  }

  function renderRecent() {
    if (recent.length === 0) {
      recentSection.classList.add('hidden');
      return;
    }
    recentSection.classList.remove('hidden');
    recentRow.innerHTML = '';
    for (const slug of recent) {
      const g = GAMES.find((x) => x.slug === slug);
      if (!g) continue;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'recent-pill';
      btn.innerHTML = `<span>${g.emoji}</span><span>${g.title}</span>`;
      btn.addEventListener('click', () => openGame(g));
      recentRow.appendChild(btn);
    }
  }

  function render() {
    renderRecent();
    gameGrid.innerHTML = '';

    const list = GAMES.filter((g) => {
      if (activeCat === 'all') return true;
      if (activeCat === 'fav') return favs.includes(g.slug);
      return g.cat === activeCat;
    });

    emptyFav.classList.toggle('hidden', list.length > 0);

    for (const g of list) {
      const best = g.readBest();
      const isFav = favs.includes(g.slug);

      const card = document.createElement('article');
      card.className = 'game-card';
      card.style.setProperty('--glow', g.glow);
      card.style.setProperty('--icon-bg', g.iconBg);

      const bestText = best > 0
        ? `🏆 ${g.prefix || ''}${best.toLocaleString()}${g.unit ? ` ${g.unit}` : ''}`
        : '尚無紀錄';

      card.innerHTML = `
        <div class="card-top">
          <div class="card-icon" aria-hidden="true">${g.emoji}</div>
          <button class="fav-btn" type="button" aria-label="收藏最愛">${isFav ? '❤️' : '🤍'}</button>
        </div>
        <div class="card-body">
          <div class="card-title">${g.title}</div>
          <div class="card-sub">${g.desc}</div>
        </div>
        <div class="card-footer">
          <span class="best-tag ${best > 0 ? '' : 'none'}">${bestText}</span>
          <span class="play-pill">開始 ›</span>
        </div>
      `;

      const favBtn = card.querySelector('.fav-btn');
      favBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleFav(g.slug);
      });

      card.addEventListener('click', () => openGame(g));
      gameGrid.appendChild(card);
    }
  }

  // Events
  filterBar.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      activeCat = chip.dataset.cat;
      filterBar.querySelectorAll('.chip').forEach((c) => c.classList.toggle('active', c === chip));
      render();
    });
  });

  btnRandom.addEventListener('click', () => {
    const pick = GAMES[Math.floor(Math.random() * GAMES.length)];
    openGame(pick);
  });

  if (btnRefresh) {
    btnRefresh.addEventListener('click', () => {
      window.location.replace(`${window.location.pathname}?t=${Date.now()}`);
    });
  }

  btnBackHub.addEventListener('click', () => closePlayer(false));

  window.addEventListener('popstate', () => {
    if (!window.location.hash) {
      closePlayer(true);
    }
  });

  // Refresh high scores when returning to tab
  window.addEventListener('focus', render);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) render();
  });

  // Init
  render();
})();
