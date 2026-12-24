(() => {
  const WIDTH = 194;
  const HEIGHT = 368;

  const PRESET_WALLPAPERS = [
    {
      id: "aurora",
      name: "Aurora",
      draw(ctx, w, h) {
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, "#050914");
        bg.addColorStop(0.55, "#0b2438");
        bg.addColorStop(1, "#040812");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        const g1 = ctx.createRadialGradient(w * 0.25, h * 0.28, 10, w * 0.25, h * 0.28, 180);
        g1.addColorStop(0, "rgba(0, 255, 196, 0.55)");
        g1.addColorStop(1, "rgba(0, 255, 196, 0)");
        ctx.fillStyle = g1;
        ctx.fillRect(0, 0, w, h);

        const g2 = ctx.createRadialGradient(w * 0.85, h * 0.52, 10, w * 0.85, h * 0.52, 170);
        g2.addColorStop(0, "rgba(74, 128, 255, 0.55)");
        g2.addColorStop(1, "rgba(74, 128, 255, 0)");
        ctx.fillStyle = g2;
        ctx.fillRect(0, 0, w, h);

        // Subtle stars
        ctx.fillStyle = "rgba(255,255,255,0.65)";
        const stars = [
          [24, 34, 1.2], [78, 22, 0.9], [156, 48, 1.4], [118, 86, 1],
          [38, 112, 0.8], [164, 134, 1.1], [66, 290, 0.9], [142, 316, 1.2],
          [28, 248, 1], [170, 220, 0.8]
        ];
        stars.forEach(([x, y, r]) => {
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    },
    {
      id: "cyber",
      name: "Cyber Neon",
      draw(ctx, w, h) {
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, "#140826");
        bg.addColorStop(0.5, "#0d0f2a");
        bg.addColorStop(1, "#071a2e");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Glowing diagonal ribbons
        ctx.save();
        ctx.translate(w / 2, h / 2);
        ctx.rotate(-0.45);
        const r1 = ctx.createLinearGradient(-150, 0, 150, 0);
        r1.addColorStop(0, "rgba(255, 0, 128, 0)");
        r1.addColorStop(0.5, "rgba(255, 0, 128, 0.5)");
        r1.addColorStop(1, "rgba(255, 0, 128, 0)");
        ctx.fillStyle = r1;
        ctx.fillRect(-160, -80, 320, 38);

        const r2 = ctx.createLinearGradient(-150, 0, 150, 0);
        r2.addColorStop(0, "rgba(0, 229, 255, 0)");
        r2.addColorStop(0.5, "rgba(0, 229, 255, 0.48)");
        r2.addColorStop(1, "rgba(0, 229, 255, 0)");
        ctx.fillStyle = r2;
        ctx.fillRect(-160, 42, 320, 32);
        ctx.restore();

        // Bottom perspective grid
        ctx.strokeStyle = "rgba(0, 229, 255, 0.2)";
        ctx.lineWidth = 1;
        for (let y = 260; y <= h; y += 16) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }
        for (let x = -40; x <= w + 40; x += 28) {
          ctx.beginPath();
          ctx.moveTo(w / 2, 240);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
      }
    },
    {
      id: "sunset",
      name: "Sunset",
      draw(ctx, w, h) {
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, "#1c1230");
        bg.addColorStop(0.38, "#6a2c5a");
        bg.addColorStop(0.68, "#d65d50");
        bg.addColorStop(1, "#f7a454");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Sun
        const sun = ctx.createRadialGradient(w / 2, 210, 6, w / 2, 210, 46);
        sun.addColorStop(0, "#fff2b2");
        sun.addColorStop(0.7, "#ffae52");
        sun.addColorStop(1, "rgba(255, 174, 82, 0)");
        ctx.fillStyle = sun;
        ctx.beginPath();
        ctx.arc(w / 2, 210, 46, 0, Math.PI * 2);
        ctx.fill();

        // Mountains
        ctx.fillStyle = "#2b1631";
        ctx.beginPath();
        ctx.moveTo(0, 275);
        ctx.lineTo(48, 232);
        ctx.lineTo(106, 268);
        ctx.lineTo(152, 226);
        ctx.lineTo(w, 264);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = "#140b1d";
        ctx.beginPath();
        ctx.moveTo(0, 312);
        ctx.lineTo(66, 278);
        ctx.lineTo(132, 304);
        ctx.lineTo(w, 274);
        ctx.lineTo(w, h);
        ctx.lineTo(0, h);
        ctx.closePath();
        ctx.fill();
      }
    },
    {
      id: "amoled",
      name: "AMOLED Dark",
      draw(ctx, w, h) {
        ctx.fillStyle = "#000000";
        ctx.fillRect(0, 0, w, h);
        const g = ctx.createRadialGradient(w / 2, h * 0.45, 8, w / 2, h * 0.45, 130);
        g.addColorStop(0, "rgba(0, 229, 255, 0.22)");
        g.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
    },
    {
      id: "emerald",
      name: "Emerald",
      draw(ctx, w, h) {
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, "#031a16");
        bg.addColorStop(0.5, "#073b32");
        bg.addColorStop(1, "#021214");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        const g = ctx.createRadialGradient(w * 0.72, h * 0.26, 8, w * 0.72, h * 0.26, 160);
        g.addColorStop(0, "rgba(52, 211, 153, 0.55)");
        g.addColorStop(1, "rgba(52, 211, 153, 0)");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);

        const g2 = ctx.createRadialGradient(w * 0.22, h * 0.78, 8, w * 0.22, h * 0.78, 150);
        g2.addColorStop(0, "rgba(16, 185, 129, 0.38)");
        g2.addColorStop(1, "rgba(16, 185, 129, 0)");
        ctx.fillStyle = g2;
        ctx.fillRect(0, 0, w, h);
      }
    },
    {
      id: "ocean",
      name: "Ocean Blue",
      draw(ctx, w, h) {
        const bg = ctx.createLinearGradient(0, 0, 0, h);
        bg.addColorStop(0, "#041226");
        bg.addColorStop(0.55, "#0d3b66");
        bg.addColorStop(1, "#031324");
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        ctx.fillStyle = "rgba(56, 189, 248, 0.16)";
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          const y0 = 210 + i * 36;
          ctx.moveTo(0, y0);
          ctx.bezierCurveTo(w * 0.35, y0 - 24, w * 0.65, y0 + 24, w, y0 - 10);
          ctx.lineTo(w, h);
          ctx.lineTo(0, h);
          ctx.closePath();
          ctx.fill();
        }
      }
    }
  ];

  const PALETTES = [
    { name: "Cyan", primary: "#FFFFFF", accent: "#00E5FF" },
    { name: "Neon Pink", primary: "#FFFFFF", accent: "#FF4D94" },
    { name: "Emerald", primary: "#ECFFF7", accent: "#34D399" },
    { name: "Amber", primary: "#FFF7E6", accent: "#FFB020" },
    { name: "Violet", primary: "#F5F0FF", accent: "#A78BFA" },
    { name: "Minimal", primary: "#FFFFFF", accent: "#94A3B8" }
  ];

  const DAYS_ID = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
  const MONTHS_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

  const defaultState = {
    presetId: "aurora",
    customImageDataUrl: null,
    customImageName: "",
    zoom: 100,
    offsetX: 0,
    offsetY: 0,
    dim: 25,
    blur: 0,
    brightness: 100,
    mode: "normal",
    liveTime: true,
    manualHour: 10,
    manualMinute: 9,
    clockStyle: "stacked",
    font: "Inter",
    clockPos: "center",
    timeFormat: "24",
    clockSize: 100,
    showDate: true,
    showSeconds: false,
    showShadow: true,
    showGlass: false,
    showBattery: true,
    showSteps: true,
    showHeart: true,
    showCalories: false,
    showWeather: true,
    steps: 7842,
    battery: 84,
    heart: 72,
    calories: 340,
    temp: 28,
    label: "",
    primaryColor: "#FFFFFF",
    accentColor: "#00E5FF",
    showBorder: false,
    showStepGoal: true,
    stepGoal: 10000
  };

  let state = { ...defaultState };
  let customImg = null;

  const canvas = document.getElementById("watchCanvas");
  const ctx = canvas.getContext("2d");

  const $ = (id) => document.getElementById(id);

  function loadCustomImage(dataUrl, cb) {
    if (!dataUrl) {
      customImg = null;
      if (cb) cb();
      return;
    }
    const img = new Image();
    img.onload = () => {
      customImg = img;
      if (cb) cb();
    };
    img.src = dataUrl;
  }

  function drawWallpaperLayer(targetCtx, w, h, includeDim = true) {
    targetCtx.save();
    targetCtx.fillStyle = "#000000";
    targetCtx.fillRect(0, 0, w, h);

    if (state.mode === "aod" && includeDim) {
      targetCtx.restore();
      return;
    }

    const filters = [];
    if (state.blur > 0) filters.push(`blur(${state.blur}px)`);
    if (state.brightness !== 100) filters.push(`brightness(${state.brightness}%)`);
    targetCtx.filter = filters.length ? filters.join(" ") : "none";

    if (customImg) {
      const scaleCover = Math.max(w / customImg.width, h / customImg.height);
      const scale = scaleCover * (state.zoom / 100);
      const drawW = customImg.width * scale;
      const drawH = customImg.height * scale;
      const dx = (w - drawW) / 2 + (state.offsetX / 100) * w;
      const dy = (h - drawH) / 2 + (state.offsetY / 100) * h;
      targetCtx.drawImage(customImg, dx, dy, drawW, drawH);
    } else {
      const preset = PRESET_WALLPAPERS.find((p) => p.id === state.presetId) || PRESET_WALLPAPERS[0];
      targetCtx.save();
      const s = state.zoom / 100;
      targetCtx.translate(w / 2 + (state.offsetX / 100) * w, h / 2 + (state.offsetY / 100) * h);
      targetCtx.scale(s, s);
      targetCtx.translate(-w / 2, -h / 2);
      preset.draw(targetCtx, w, h);
      targetCtx.restore();
    }

    targetCtx.filter = "none";
    if (state.dim > 0) {
      targetCtx.fillStyle = `rgba(0, 0, 0, ${state.dim / 100})`;
      targetCtx.fillRect(0, 0, w, h);
    }
    targetCtx.restore();
  }

  function roundedRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function getClockParts() {
    const now = new Date();
    let h = state.liveTime ? now.getHours() : Number(state.manualHour) || 0;
    const m = state.liveTime ? now.getMinutes() : Number(state.manualMinute) || 0;
    const s = now.getSeconds();
    let suffix = "";
    if (state.timeFormat === "12") {
      suffix = h >= 12 ? "PM" : "AM";
      h = h % 12 || 12;
    }
    return {
      hh: String(h).padStart(2, "0"),
      mm: String(m).padStart(2, "0"),
      ss: String(s).padStart(2, "0"),
      suffix,
      dayStr: `${DAYS_ID[now.getDay()]}, ${now.getDate()} ${MONTHS_ID[now.getMonth()]}`
    };
  }

  function render() {
    const isAOD = state.mode === "aod";
    drawWallpaperLayer(ctx, WIDTH, HEIGHT, true);

    const primary = isAOD ? "rgba(255,255,255,0.72)" : state.primaryColor;
    const accent = isAOD ? "rgba(255,255,255,0.45)" : state.accentColor;
    const fontFamily = `"${state.font}", "Inter", sans-serif`;

    // Optional border
    if (state.showBorder && !isAOD) {
      ctx.save();
      ctx.strokeStyle = accent;
      ctx.globalAlpha = 0.55;
      ctx.lineWidth = 2;
      roundedRect(ctx, 5, 5, WIDTH - 10, HEIGHT - 10, 14);
      ctx.stroke();
      ctx.restore();
    }

    // Top status bar (Battery & Weather)
    if (!isAOD) {
      ctx.save();
      ctx.font = `600 11px ${fontFamily}`;
      ctx.textBaseline = "middle";
      if (state.showWeather) {
        ctx.fillStyle = primary;
        ctx.textAlign = "left";
        ctx.fillText(`☀ ${state.temp}°C`, 14, 22);
      }
      if (state.showBattery) {
        const bx = WIDTH - 38;
        const by = 16;
        ctx.strokeStyle = primary;
        ctx.lineWidth = 1.2;
        roundedRect(ctx, bx, by, 22, 11, 2.5);
        ctx.stroke();
        ctx.fillStyle = primary;
        ctx.fillRect(bx + 23, by + 3, 2, 5);
        const pct = Math.max(0, Math.min(100, Number(state.battery) || 0));
        ctx.fillStyle = pct <= 20 ? "#ff5c72" : accent;
        roundedRect(ctx, bx + 2, by + 2, Math.max(2, (18 * pct) / 100), 7, 1.5);
        ctx.fill();
        ctx.textAlign = "right";
        ctx.fillStyle = primary;
        ctx.fillText(`${pct}%`, bx - 5, 22);
      }
      ctx.restore();
    }

    // Clock vertical anchor
    let centerY = 172;
    if (state.clockPos === "top") centerY = 122;
    if (state.clockPos === "bottom") centerY = 236;

    const { hh, mm, ss, suffix, dayStr } = getClockParts();
    const scale = state.clockSize / 100;

    // Glass card behind clock
    if (state.showGlass && !isAOD) {
      ctx.save();
      const boxH = state.clockStyle === "stacked" ? 136 : 96;
      const boxY = centerY - boxH / 2 - 2;
      ctx.fillStyle = "rgba(8, 12, 22, 0.45)";
      ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
      ctx.lineWidth = 1;
      roundedRect(ctx, 16, boxY, WIDTH - 32, boxH, 18);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Shadow helper
    ctx.save();
    if (state.showShadow && !isAOD) {
      ctx.shadowColor = "rgba(0, 0, 0, 0.65)";
      ctx.shadowBlur = 10;
      ctx.shadowOffsetY = 3;
    }

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    if (state.clockStyle === "stacked") {
      ctx.fillStyle = primary;
      ctx.font = `800 ${Math.round(58 * scale)}px ${fontFamily}`;
      ctx.fillText(hh, WIDTH / 2, centerY - 26 * scale);
      ctx.fillStyle = accent;
      ctx.fillText(mm, WIDTH / 2, centerY + 26 * scale);
      if (state.showSeconds && !isAOD) {
        ctx.font = `600 12px ${fontFamily}`;
        ctx.fillStyle = primary;
        ctx.fillText(`${ss}s ${suffix}`.trim(), WIDTH / 2, centerY + 60 * scale);
      } else if (suffix) {
        ctx.font = `600 11px ${fontFamily}`;
        ctx.fillStyle = primary;
        ctx.fillText(suffix, WIDTH / 2, centerY + 58 * scale);
      }
      if (state.showDate) {
        ctx.font = `600 12px ${fontFamily}`;
        ctx.fillStyle = primary;
        ctx.fillText(dayStr, WIDTH / 2, centerY - 62 * scale);
      }
    } else if (state.clockStyle === "digital") {
      ctx.fillStyle = primary;
      ctx.font = `800 ${Math.round(44 * scale)}px ${fontFamily}`;
      ctx.fillText(`${hh}:${mm}`, WIDTH / 2, centerY);
      if (state.showDate) {
        ctx.font = `600 12px ${fontFamily}`;
        ctx.fillStyle = accent;
        ctx.fillText(dayStr, WIDTH / 2, centerY - 34 * scale);
      }
      if (state.showSeconds && !isAOD) {
        ctx.font = `600 12px ${fontFamily}`;
        ctx.fillStyle = primary;
        ctx.fillText(`${ss} detik ${suffix}`.trim(), WIDTH / 2, centerY + 32 * scale);
      } else if (suffix) {
        ctx.font = `600 11px ${fontFamily}`;
        ctx.fillStyle = primary;
        ctx.fillText(suffix, WIDTH / 2, centerY + 30 * scale);
      }
    } else if (state.clockStyle === "minimal") {
      ctx.fillStyle = primary;
      ctx.font = `600 ${Math.round(38 * scale)}px ${fontFamily}`;
      ctx.fillText(`${hh}·${mm}`, WIDTH / 2, centerY);
      ctx.fillStyle = accent;
      ctx.fillRect(WIDTH / 2 - 22, centerY + 24 * scale, 44, 2);
      if (state.showDate) {
        ctx.font = `500 11px ${fontFamily}`;
        ctx.fillStyle = primary;
        ctx.fillText(dayStr.toUpperCase(), WIDTH / 2, centerY + 38 * scale);
      }
    } else if (state.clockStyle === "hybrid") {
      const r = 64 * Math.min(1.06, Math.max(0.85, scale));
      // Background ring
      ctx.save();
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(255,255,255,0.16)";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(WIDTH / 2, centerY, r, 0, Math.PI * 2);
      ctx.stroke();
      // Step goal arc
      if (state.showStepGoal) {
        const goal = Math.max(500, Number(state.stepGoal) || 10000);
        const progress = Math.max(0.02, Math.min(1, (Number(state.steps) || 0) / goal));
        ctx.strokeStyle = accent;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.arc(WIDTH / 2, centerY, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * progress);
        ctx.stroke();
      }
      ctx.restore();

      ctx.fillStyle = primary;
      ctx.font = `800 ${Math.round(34 * scale)}px ${fontFamily}`;
      ctx.fillText(`${hh}:${mm}`, WIDTH / 2, centerY - 4);
      if (state.showDate) {
        ctx.font = `600 10.5px ${fontFamily}`;
        ctx.fillStyle = accent;
        ctx.fillText(dayStr, WIDTH / 2, centerY + 24);
      }
    }
    ctx.restore();

    // Optional personal label
    if (state.label.trim() && !isAOD) {
      ctx.save();
      ctx.font = `600 11px ${fontFamily}`;
      ctx.fillStyle = accent;
      ctx.textAlign = "center";
      ctx.fillText(state.label.trim(), WIDTH / 2, HEIGHT - 82);
      ctx.restore();
    }

    // Bottom widgets
    if (!isAOD) {
      const items = [];
      if (state.showSteps) items.push({ icon: "👣", val: Number(state.steps).toLocaleString("id-ID") });
      if (state.showHeart) items.push({ icon: "♥", val: `${state.heart}` });
      if (state.showCalories) items.push({ icon: "🔥", val: `${state.calories}` });

      if (items.length > 0) {
        const boxY = HEIGHT - 60;
        const gap = 6;
        const margin = 12;
        const cardW = (WIDTH - margin * 2 - gap * (items.length - 1)) / items.length;
        items.forEach((item, idx) => {
          const x = margin + idx * (cardW + gap);
          ctx.save();
          ctx.fillStyle = "rgba(0, 0, 0, 0.42)";
          ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
          ctx.lineWidth = 1;
          roundedRect(ctx, x, boxY, cardW, 42, 10);
          ctx.fill();
          ctx.stroke();

          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillStyle = accent;
          ctx.font = `600 12px ${fontFamily}`;
          ctx.fillText(item.icon, x + cardW / 2, boxY + 13);

          ctx.fillStyle = primary;
          ctx.font = `700 11px ${fontFamily}`;
          ctx.fillText(item.val, x + cardW / 2, boxY + 30);
          ctx.restore();
        });
      }
    }
  }

  function renderPresets() {
    const grid = $("presetGrid");
    grid.innerHTML = "";
    PRESET_WALLPAPERS.forEach((p) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "preset-item" + (!state.customImageDataUrl && state.presetId === p.id ? " active" : "");
      const thumb = document.createElement("canvas");
      thumb.width = 97;
      thumb.height = 184;
      const tctx = thumb.getContext("2d");
      p.draw(tctx, thumb.width, thumb.height);
      const label = document.createElement("span");
      label.textContent = p.name;
      btn.appendChild(thumb);
      btn.appendChild(label);
      btn.addEventListener("click", () => {
        state.presetId = p.id;
        state.customImageDataUrl = null;
        state.customImageName = "";
        customImg = null;
        $("customImgActions").hidden = true;
        updatePresetActive();
        render();
      });
      grid.appendChild(btn);
    });
  }

  function updatePresetActive() {
    document.querySelectorAll(".preset-item").forEach((el, idx) => {
      const p = PRESET_WALLPAPERS[idx];
      el.classList.toggle("active", !state.customImageDataUrl && p && p.id === state.presetId);
    });
  }

  function renderPalettes() {
    const grid = $("paletteGrid");
    grid.innerHTML = "";
    PALETTES.forEach((pal) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "palette-btn";
      btn.innerHTML = `<span class="palette-dots"><i style="background:${pal.primary}"></i><i style="background:${pal.accent}"></i></span><span>${pal.name}</span>`;
      btn.addEventListener("click", () => {
        state.primaryColor = pal.primary;
        state.accentColor = pal.accent;
        syncInputs();
        render();
      });
      grid.appendChild(btn);
    });
  }

  function syncInputs() {
    $("rngZoom").value = state.zoom;
    $("valZoom").textContent = `${state.zoom}%`;
    $("rngOffsetX").value = state.offsetX;
    $("valOffsetX").textContent = `${state.offsetX}%`;
    $("rngOffsetY").value = state.offsetY;
    $("valOffsetY").textContent = `${state.offsetY}%`;
    $("rngDim").value = state.dim;
    $("valDim").textContent = `${state.dim}%`;
    $("rngBlur").value = state.blur;
    $("valBlur").textContent = `${state.blur} px`;
    $("rngBrightness").value = state.brightness;
    $("valBrightness").textContent = `${state.brightness}%`;

    $("chkLiveTime").checked = state.liveTime;
    $("manualTimeCard").hidden = state.liveTime;
    $("numHour").value = state.manualHour;
    $("numMinute").value = state.manualMinute;

    $("selFont").value = state.font;
    $("rngClockSize").value = state.clockSize;
    $("valClockSize").textContent = `${state.clockSize}%`;
    $("chkDate").checked = state.showDate;
    $("chkSeconds").checked = state.showSeconds;
    $("chkShadow").checked = state.showShadow;
    $("chkGlass").checked = state.showGlass;

    $("chkBattery").checked = state.showBattery;
    $("chkSteps").checked = state.showSteps;
    $("chkHeart").checked = state.showHeart;
    $("chkCalories").checked = state.showCalories;
    $("chkWeather").checked = state.showWeather;

    $("inpSteps").value = state.steps;
    $("inpBattery").value = state.battery;
    $("inpHeart").value = state.heart;
    $("inpCalories").value = state.calories;
    $("inpTemp").value = state.temp;
    $("inpName").value = state.label;

    $("clrPrimary").value = state.primaryColor;
    $("txtPrimary").value = state.primaryColor;
    $("clrAccent").value = state.accentColor;
    $("txtAccent").value = state.accentColor;
    $("chkBorder").checked = state.showBorder;
    $("chkStepGoal").checked = state.showStepGoal;
    $("inpStepGoal").value = state.stepGoal;

    document.querySelectorAll(".pill").forEach((b) => b.classList.toggle("active", b.dataset.mode === state.mode));
    document.querySelectorAll("#clockStyleGrid .choice-btn").forEach((b) => b.classList.toggle("active", b.dataset.style === state.clockStyle));
    document.querySelectorAll("#clockPosGroup button").forEach((b) => b.classList.toggle("active", b.dataset.pos === state.clockPos));
    document.querySelectorAll("#timeFormatGroup button").forEach((b) => b.classList.toggle("active", b.dataset.format === state.timeFormat));

    $("customImgActions").hidden = !state.customImageDataUrl;
    $("customImgName").textContent = state.customImageName || "wallpaper.jpg";
    updatePresetActive();
  }

  function downloadDataUrl(url, filename) {
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  function bindEvents() {
    // Tabs
    document.querySelectorAll(".tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".tab").forEach((t) => t.classList.remove("active"));
        document.querySelectorAll(".tab-content").forEach((c) => c.classList.remove("active"));
        tab.classList.add("active");
        $(`tab-${tab.dataset.tab}`).classList.add("active");
      });
    });

    // Mode pills
    document.querySelectorAll(".pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.mode = pill.dataset.mode;
        syncInputs();
        render();
      });
    });

    // Upload wallpaper
    const zone = $("uploadZone");
    const fileInput = $("inputWallpaper");
    zone.addEventListener("click", () => fileInput.click());
    zone.addEventListener("dragover", (e) => {
      e.preventDefault();
      zone.classList.add("dragover");
    });
    zone.addEventListener("dragleave", () => zone.classList.remove("dragover"));
    zone.addEventListener("drop", (e) => {
      e.preventDefault();
      zone.classList.remove("dragover");
      const file = e.dataTransfer.files[0];
      if (file) handleImageFile(file);
    });
    fileInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) handleImageFile(file);
      fileInput.value = "";
    });
    $("btnClearWallpaper").addEventListener("click", () => {
      state.customImageDataUrl = null;
      state.customImageName = "";
      customImg = null;
      syncInputs();
      render();
    });

    function handleImageFile(file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        state.customImageDataUrl = ev.target.result;
        state.customImageName = file.name;
        loadCustomImage(state.customImageDataUrl, () => {
          syncInputs();
          render();
        });
      };
      reader.readAsDataURL(file);
    }

    // Sliders
    const bindRange = (id, key, labelId, suffix) => {
      $(id).addEventListener("input", (e) => {
        state[key] = Number(e.target.value);
        $(labelId).textContent = `${state[key]}${suffix}`;
        render();
      });
    };
    bindRange("rngZoom", "zoom", "valZoom", "%");
    bindRange("rngOffsetX", "offsetX", "valOffsetX", "%");
    bindRange("rngOffsetY", "offsetY", "valOffsetY", "%");
    bindRange("rngDim", "dim", "valDim", "%");
    bindRange("rngBlur", "blur", "valBlur", " px");
    bindRange("rngBrightness", "brightness", "valBrightness", "%");
    bindRange("rngClockSize", "clockSize", "valClockSize", "%");

    // Live time & manual time
    $("chkLiveTime").addEventListener("change", (e) => {
      state.liveTime = e.target.checked;
      $("manualTimeCard").hidden = state.liveTime;
      render();
    });
    $("numHour").addEventListener("input", (e) => {
      state.manualHour = Number(e.target.value);
      render();
    });
    $("numMinute").addEventListener("input", (e) => {
      state.manualMinute = Number(e.target.value);
      render();
    });

    // Clock layout
    document.querySelectorAll("#clockStyleGrid .choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.clockStyle = btn.dataset.style;
        syncInputs();
        render();
      });
    });
    $("selFont").addEventListener("change", (e) => {
      state.font = e.target.value;
      render();
    });
    document.querySelectorAll("#clockPosGroup button").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.clockPos = btn.dataset.pos;
        syncInputs();
        render();
      });
    });
    document.querySelectorAll("#timeFormatGroup button").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.timeFormat = btn.dataset.format;
        syncInputs();
        render();
      });
    });

    // Checkboxes
    const bindCheck = (id, key) => {
      $(id).addEventListener("change", (e) => {
        state[key] = e.target.checked;
        render();
      });
    };
    bindCheck("chkDate", "showDate");
    bindCheck("chkSeconds", "showSeconds");
    bindCheck("chkShadow", "showShadow");
    bindCheck("chkGlass", "showGlass");
    bindCheck("chkBattery", "showBattery");
    bindCheck("chkSteps", "showSteps");
    bindCheck("chkHeart", "showHeart");
    bindCheck("chkCalories", "showCalories");
    bindCheck("chkWeather", "showWeather");
    bindCheck("chkBorder", "showBorder");
    bindCheck("chkStepGoal", "showStepGoal");

    // Numeric / Text data
    const bindInput = (id, key, isNum = false) => {
      $(id).addEventListener("input", (e) => {
        state[key] = isNum ? Number(e.target.value) : e.target.value;
        render();
      });
    };
    bindInput("inpSteps", "steps", true);
    bindInput("inpBattery", "battery", true);
    bindInput("inpHeart", "heart", true);
    bindInput("inpCalories", "calories", true);
    bindInput("inpTemp", "temp", true);
    bindInput("inpName", "label", false);
    bindInput("inpStepGoal", "stepGoal", true);

    // Colors
    const bindColor = (pickerId, textId, key) => {
      $(pickerId).addEventListener("input", (e) => {
        state[key] = e.target.value.toUpperCase();
        $(textId).value = state[key];
        render();
      });
      $(textId).addEventListener("input", (e) => {
        const v = e.target.value.trim();
        if (/^#[0-9a-fA-F]{6}$/.test(v)) {
          state[key] = v.toUpperCase();
          $(pickerId).value = state[key];
          render();
        }
      });
    };
    bindColor("clrPrimary", "txtPrimary", "primaryColor");
    bindColor("clrAccent", "txtAccent", "accentColor");

    // Exports
    $("btnDownloadWallpaper").addEventListener("click", () => {
      const off = document.createElement("canvas");
      off.width = WIDTH;
      off.height = HEIGHT;
      const octx = off.getContext("2d");
      drawWallpaperLayer(octx, WIDTH, HEIGHT, false);
      downloadDataUrl(off.toDataURL("image/png"), "huawei-band-8-wallpaper-194x368.png");
    });

    $("btnDownloadPreview").addEventListener("click", () => {
      render();
      downloadDataUrl(canvas.toDataURL("image/png"), "huawei-band-8-watchface-preview.png");
    });

    // Save/Load JSON
    $("btnExportJson").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      downloadDataUrl(url, "tema-huawei-band-8.json");
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });

    $("inputImportJson").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          state = { ...defaultState, ...parsed };
          loadCustomImage(state.customImageDataUrl, () => {
            syncInputs();
            render();
          });
        } catch {
          alert("File JSON tema tidak valid.");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });

    // Reset
    $("btnReset").addEventListener("click", () => {
      state = { ...defaultState };
      customImg = null;
      syncInputs();
      render();
    });

    // Guide Modal
    $("btnGuide").addEventListener("click", () => { $("guideModal").hidden = false; });
    $("btnCloseGuide").addEventListener("click", () => { $("guideModal").hidden = true; });
    $("guideModal").addEventListener("click", (e) => {
      if (e.target === $("guideModal")) $("guideModal").hidden = true;
    });
  }

  // Init
  renderPresets();
  renderPalettes();
  syncInputs();
  bindEvents();
  render();

  // Keep clock updated when liveTime is enabled
  setInterval(() => {
    if (state.liveTime) render();
  }, 1000);
})();
