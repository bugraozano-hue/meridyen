// Etkileşimli SVG Harita Motoru (Odak Noktalı Zoom, 1:1 Pan, Katmanlar, Önizleme & Puan Vurgulama)
class MapEngine {
  constructor(svgElement, containerElement, onRegionSelect) {
    this.svg = svgElement;
    this.container = containerElement;
    this.onRegionSelect = onRegionSelect;
    this.mapData = null;
    this.regionsById = {};
    this.selectedRegionId = null;
    this.renderedPlacementKeys = new Set();

    // Transform state (Zoom & Pan)
    this.minScale = 1;
    this.maxScale = 6;
    this.scale = 1;
    this.translateX = 0;
    this.translateY = 0;

    // Etkileşim durumları
    this.isDragging = false;
    this.isPinching = false;
    this.dragMoved = false;
    this.suppressClickUntil = 0;
    this.dragStartScreenX = 0;
    this.dragStartScreenY = 0;
    this.dragStartSvg = { x: 0, y: 0 };
    this.dragStartTx = 0;
    this.dragStartTy = 0;
    this.lastPinchDist = null;
    this.lastPinchMid = null;
    this.lastTapTime = 0;
    this.lastTapX = 0;
    this.lastTapY = 0;

    this.viewportGroup = null;
    this.tooltip = null;
    this.tooltipTimer = null;
    this.tooltipPinned = false;
    this.lastPointerType = null;

    // Mobil tarayıcının kendi zoom/kaydırma jestini harita üstünde devre dışı bırak
    if (this.container) {
      this.container.style.touchAction = "none";
      this.container.style.userSelect = "none";
    }
    if (this.svg) {
      this.svg.style.touchAction = "none";
    }

    this._bindInteractions();
  }

  loadMap(mapData) {
    if (this.tooltip) this.tooltip.remove();
    window.clearTimeout(this.tooltipTimer);
    this.tooltip = null;
    this.tooltipPinned = false;
    this.lastPointerType = null;
    this.mapData = mapData;
    this.regionsById = {};
    this.selectedRegionId = null;
    this.renderedPlacementKeys.clear();
    mapData.regions.forEach(r => {
      this.regionsById[r.id] = r;
    });

    this.svg.setAttribute("viewBox", mapData.viewBox);
    this.svg.classList.toggle("is-world-map", mapData.id === "world");
    this.svg.innerHTML = "";

    this.viewportGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    this.viewportGroup.setAttribute("class", "map-viewport");
    this.svg.appendChild(this.viewportGroup);

    this.tooltip = document.createElement("div");
    this.tooltip.className = "map-tooltip";
    this.tooltip.setAttribute("role", "status");
    this.container.appendChild(this.tooltip);

    const layers = [
      {
        className: "layer-sea",
        regions: mapData.regions.filter(region => region.type === "sea"),
      },
      {
        className: "layer-lake-cutout",
        regions: mapData.regions.filter(
          region => region.type === "lake" && region.overlay !== true
        ),
      },
      {
        className: "layer-province",
        regions: mapData.regions.filter(region => region.type === "province"),
      },
      {
        className: "layer-lake-overlay",
        regions: mapData.regions.filter(
          region => region.type === "lake" && region.overlay === true
        ),
      },
    ];
    const seaLabelsGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    seaLabelsGroup.setAttribute("class", "map-layer layer-sea-labels");

    layers.forEach(({ className, regions }) => {
      const layerGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
      layerGroup.setAttribute("class", `map-layer ${className}`);

      regions.forEach(region => {
        const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
        g.setAttribute("class", `region-group type-${region.type}`);
        g.setAttribute("data-id", region.id);

        const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
        path.setAttribute("d", region.path);
        path.setAttribute("class", `region-shape region-${region.type}`);
        path.setAttribute("id", `shape-${region.id}`);

        g.appendChild(path);

        if (region.type === "sea") {
          const shortText = document.createElementNS("http://www.w3.org/2000/svg", "text");
          shortText.setAttribute("x", region.labelX);
          shortText.setAttribute("y", region.labelY + 3);
          shortText.setAttribute("text-anchor", "middle");
          shortText.setAttribute("class", "region-label label-sea");
          shortText.textContent = this.mapData.id === "world"
            ? region.shortLabel || region.name
            : region.name.replace(/ Denizi$/, "");
          seaLabelsGroup.appendChild(shortText);

          if (this.mapData.id === "world") {
            const fullText = document.createElementNS("http://www.w3.org/2000/svg", "text");
            fullText.setAttribute("x", region.labelX);
            fullText.setAttribute("y", region.labelY + 3);
            fullText.setAttribute("text-anchor", "middle");
            fullText.setAttribute("class", "region-label label-sea label-sea-full");
            fullText.textContent = region.name;
            seaLabelsGroup.appendChild(fullText);
          }
        } else if (region.type === "province") {
          const plate = document.createElementNS("http://www.w3.org/2000/svg", "text");
          plate.setAttribute("x", region.labelX);
          plate.setAttribute("y", region.labelY + 3);
          plate.setAttribute("text-anchor", "middle");
          plate.setAttribute("class", "region-label label-province-plate");
          plate.textContent = region.plate
            ? `${region.plate}`
            : this.mapData.id === "world"
              ? region.shortLabel || region.name
              : region.name.split(" ")[0].slice(0, 7);
          g.appendChild(plate);

          const name = document.createElementNS("http://www.w3.org/2000/svg", "text");
          name.setAttribute("x", region.labelX);
          name.setAttribute("y", region.labelY + 3);
          name.setAttribute("text-anchor", "middle");
          name.setAttribute("class", "region-label label-province-name");
          name.textContent = region.name;
          g.appendChild(name);
        } else if (region.type === "lake") {
          if (region.overlay === true) {
            const hitArea = document.createElementNS("http://www.w3.org/2000/svg", "path");
            hitArea.setAttribute("d", region.path);
            hitArea.setAttribute("class", "lake-hit-area");
            g.insertBefore(hitArea, path);
          }

          const name = document.createElementNS("http://www.w3.org/2000/svg", "text");
          name.setAttribute("x", region.labelX);
          name.setAttribute("y", region.labelY + 4);
          name.setAttribute("text-anchor", "middle");
          name.setAttribute("class", "region-label label-lake");
          name.textContent = region.name;
          g.appendChild(name);
        }

        g.addEventListener("pointerenter", (e) => {
          this.lastPointerType = e.pointerType;
          this._showRegionTooltip(region, e);
        });
        g.addEventListener("pointermove", (e) => {
          this.lastPointerType = e.pointerType;
          this._showRegionTooltip(region, e);
        });
        g.addEventListener("pointerleave", () => {
          if (!this.tooltipPinned) this._hideRegionTooltip();
        });

        // Tıklama / Dokunma seçimi (sürükleme veya pinch yoksa)
        g.addEventListener("click", (e) => {
          if (this.dragMoved || Date.now() < this.suppressClickUntil) return;
          e.stopPropagation();
          this._showRegionTooltip(region, e);
          this.selectRegion(region.id);
        });

        layerGroup.appendChild(g);
      });

      this.viewportGroup.appendChild(layerGroup);
    });

    this.viewportGroup.appendChild(seaLabelsGroup);

    // Pullar için en üst katman
    this.tokensGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
    this.tokensGroup.setAttribute("class", "map-layer layer-tokens");
    this.viewportGroup.appendChild(this.tokensGroup);

    this.resetZoom();
  }

  selectRegion(regionId) {
    if (!this.regionsById[regionId]) return;
    this.selectedRegionId = regionId;
    this._updateSelectionVisuals();
    if (this.onRegionSelect) {
      this.onRegionSelect(this.regionsById[regionId]);
    }
  }

  clearPreviewSelection() {
    this.selectedRegionId = null;
    this._updateSelectionVisuals();
  }

  focusRegion(regionId) {
    const region = this.regionsById[regionId];
    if (!region) return;
    this.selectRegion(regionId);

    const [vbX, vbY, vbW, vbH] = this._getViewBox();
    const centerX = vbX + vbW / 2;
    const centerY = vbY + vbH / 2;
    this.scale = 2.4;
    this.translateX = centerX - region.labelX * this.scale;
    this.translateY = centerY - region.labelY * this.scale;
    this._clampTransform();
    this._applyTransform();
  }

  _updateSelectionVisuals() {
    this.svg.querySelectorAll(".region-shape").forEach(el => {
      el.classList.remove("is-preview");
    });
    if (this.selectedRegionId) {
      const target = this.svg.querySelector(`#shape-${CSS.escape(this.selectedRegionId)}`);
      if (target) target.classList.add("is-preview");
    }
  }

  renderPlacements(placements, players, revealAnswers = null) {
    // Önce varsa eski sonuç sınıflarını temizle
    this.svg.querySelectorAll(".region-shape").forEach(el => {
      el.classList.remove("is-correct", "is-neighbor", "is-occupied");
    });

    if (revealAnswers) {
      const correctSet = new Set(revealAnswers.correctIds);
      const neighborSet = new Set(revealAnswers.neighborIds);

      correctSet.forEach(id => {
        const el = this.svg.querySelector(`#shape-${CSS.escape(id)}`);
        if (el) el.classList.add("is-correct");
      });
      neighborSet.forEach(id => {
        if (!correctSet.has(id)) {
          const el = this.svg.querySelector(`#shape-${CSS.escape(id)}`);
          if (el) el.classList.add("is-neighbor");
        }
      });
    }

    // Pulları çiz
    this.tokensGroup.innerHTML = "";
    const nextPlacementKeys = new Set();
    placements.forEach(p => {
      const region = this.regionsById[p.regionId];
      const player = players.find(pl => pl.id === p.playerId);
      if (!region || !player) return;
      const placementKey = `${p.playerId}:${p.regionId}`;
      const isNewPlacement = !this.renderedPlacementKeys.has(placementKey);
      nextPlacementKeys.add(placementKey);

      const shape = this.svg.querySelector(`#shape-${CSS.escape(p.regionId)}`);
      if (shape) shape.classList.add("is-occupied");

      const g = document.createElementNS("http://www.w3.org/2000/svg", "g");
      g.setAttribute("class", "map-token-placement");
      g.setAttribute("transform", `translate(${region.labelX}, ${region.labelY})`);

      const shadow = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
      shadow.setAttribute("cx", "0");
      shadow.setAttribute("cy", "9");
      shadow.setAttribute("rx", "10");
      shadow.setAttribute("ry", "3.5");
      shadow.setAttribute("class", "map-token-shadow");

      const pawn = document.createElementNS("http://www.w3.org/2000/svg", "path");
      pawn.setAttribute("d", "M 0,-12 C 5,-12 7,-8 7,-4 L 4,0 L 9,7 Q 10,10 6,10 H -6 Q -10,10 -9,7 L -4,0 L -7,-4 C -7,-8 -5,-12 0,-12 Z");
      pawn.setAttribute("fill", player.color);
      pawn.setAttribute("stroke", "#fff7e8");
      pawn.setAttribute("stroke-width", "1.8");
      pawn.setAttribute("class", "map-token-pawn");

      const pawnGroup = document.createElementNS("http://www.w3.org/2000/svg", "g");
      pawnGroup.setAttribute(
        "class",
        `map-token-pawn-group${isNewPlacement ? " is-new-placement" : ""}`
      );
      pawnGroup.appendChild(pawn);

      const highlight = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
      highlight.setAttribute("cx", "0");
      highlight.setAttribute("cy", "-8.5");
      highlight.setAttribute("rx", "3.2");
      highlight.setAttribute("ry", "1.1");
      highlight.setAttribute("class", "map-token-highlight");

      const initial = document.createElementNS("http://www.w3.org/2000/svg", "text");
      initial.setAttribute("y", "5");
      initial.setAttribute("text-anchor", "middle");
      initial.setAttribute("class", "map-token-initial");
      initial.setAttribute("font-weight", "800");
      initial.textContent = player.initials ||
        Array.from(player.name).slice(0, 2).join("").toLocaleUpperCase("tr-TR");

      g.appendChild(shadow);
      g.appendChild(pawnGroup);
      g.appendChild(highlight);
      g.appendChild(initial);
      this.tokensGroup.appendChild(g);
    });
    this.renderedPlacementKeys = nextPlacementKeys;
  }

  zoomIn() {
    const rect = this.container.getBoundingClientRect();
    this._zoomAtScreenPoint(
      this.scale * 1.35,
      rect.left + rect.width / 2,
      rect.top + rect.height / 2
    );
  }

  zoomOut() {
    const rect = this.container.getBoundingClientRect();
    this._zoomAtScreenPoint(
      this.scale / 1.35,
      rect.left + rect.width / 2,
      rect.top + rect.height / 2
    );
  }

  resetZoom() {
    this.scale = this.minScale;
    this.translateX = 0;
    this.translateY = 0;
    this._applyTransform();
  }

  _getViewBox() {
    const raw = (this.mapData && this.mapData.viewBox)
      || this.svg.getAttribute("viewBox")
      || "0 0 1000 500";
    const parts = raw.trim().split(/[\s,]+/).map(Number);
    if (parts.length === 4 && parts.every(Number.isFinite)) return parts;
    return [0, 0, 1000, 500];
  }

  _clampScale(scale) {
    return Math.min(this.maxScale, Math.max(this.minScale, scale));
  }

  _screenToSvg(clientX, clientY) {
    const rect = this.svg.getBoundingClientRect();
    const [vbX, vbY, vbW, vbH] = this._getViewBox();
    if (!rect.width || !rect.height) {
      return { x: vbX + vbW / 2, y: vbY + vbH / 2 };
    }

    const par = (this.svg.getAttribute("preserveAspectRatio") || "xMidYMid meet").trim();
    if (par === "none") {
      return {
        x: vbX + ((clientX - rect.left) / rect.width) * vbW,
        y: vbY + ((clientY - rect.top) / rect.height) * vbH,
      };
    }

    const fitScale = Math.min(rect.width / vbW, rect.height / vbH);
    const renderedW = vbW * fitScale;
    const renderedH = vbH * fitScale;
    const offsetX = rect.left + (rect.width - renderedW) / 2;
    const offsetY = rect.top + (rect.height - renderedH) / 2;

    return {
      x: vbX + (clientX - offsetX) / fitScale,
      y: vbY + (clientY - offsetY) / fitScale,
    };
  }

  _zoomAtScreenPoint(targetScale, clientX, clientY) {
    const newScale = this._clampScale(targetScale);
    if (Math.abs(newScale - this.scale) < 0.0001) return;

    const focal = this._screenToSvg(clientX, clientY);
    const ratio = newScale / this.scale;

    this.translateX = focal.x - (focal.x - this.translateX) * ratio;
    this.translateY = focal.y - (focal.y - this.translateY) * ratio;
    this.scale = newScale;

    this._clampTransform();
    this._applyTransform();
  }

  _clampTransform() {
    if (this.scale <= this.minScale + 0.001) {
      this.scale = this.minScale;
      this.translateX = 0;
      this.translateY = 0;
      return;
    }

    const [vbX, vbY, vbW, vbH] = this._getViewBox();
    const rect = this.svg.getBoundingClientRect();

    let visLeft = vbX;
    let visRight = vbX + vbW;
    let visTop = vbY;
    let visBottom = vbY + vbH;

    if (rect.width > 0 && rect.height > 0) {
      const topLeft = this._screenToSvg(rect.left, rect.top);
      const bottomRight = this._screenToSvg(rect.right, rect.bottom);
      visLeft = topLeft.x;
      visRight = bottomRight.x;
      visTop = topLeft.y;
      visBottom = bottomRight.y;
    }

    const visW = visRight - visLeft;
    const visH = visBottom - visTop;
    const mapW = vbW * this.scale;
    const mapH = vbH * this.scale;

    if (mapW <= visW) {
      this.translateX = (visLeft + visRight - (2 * vbX + vbW) * this.scale) / 2;
    } else {
      const minTx = visRight - (vbX + vbW) * this.scale;
      const maxTx = visLeft - vbX * this.scale;
      this.translateX = Math.min(maxTx, Math.max(minTx, this.translateX));
    }

    if (mapH <= visH) {
      this.translateY = (visTop + visBottom - (2 * vbY + vbH) * this.scale) / 2;
    } else {
      const minTy = visBottom - (vbY + vbH) * this.scale;
      const maxTy = visTop - vbY * this.scale;
      this.translateY = Math.min(maxTy, Math.max(minTy, this.translateY));
    }
  }

  _applyTransform() {
    if (!this.viewportGroup) return;
    this.viewportGroup.setAttribute(
      "transform",
      `translate(${this.translateX.toFixed(2)}, ${this.translateY.toFixed(2)}) scale(${this.scale.toFixed(4)})`
    );
    const zoomThreshold = this.mapData && this.mapData.id === "world" ? 1.7 : 1.8;
    this.svg.classList.toggle("is-zoomed", this.scale >= zoomThreshold);
  }

  _showRegionTooltip(region, event) {
    if (!this.tooltip) return;
    const isWorldMap = this.mapData && this.mapData.id === "world";
    const typeLabel = region.type === "lake"
      ? "Göl"
      : region.type === "sea"
        ? isWorldMap ? "Okyanus/Deniz" : "Deniz"
        : "Bölge";
    const label = region.type === "province" && region.plate
      ? `${region.plate} • ${region.name}`
      : `${typeLabel} • ${region.name}`;
    this.tooltip.textContent = label;
    this.tooltip.classList.add("is-visible");

    const bounds = this.container.getBoundingClientRect();
    const width = this.tooltip.offsetWidth;
    const height = this.tooltip.offsetHeight;
    const pointerX = event.clientX - bounds.left;
    const pointerY = event.clientY - bounds.top;
    const x = Math.max(width / 2 + 8, Math.min(bounds.width - width / 2 - 8, pointerX));
    const y = Math.max(height + 12, pointerY);
    this.tooltip.style.left = `${x}px`;
    this.tooltip.style.top = `${y}px`;

    if (event.pointerType === "touch") this.tooltipPinned = true;
    else if (event.pointerType) this.tooltipPinned = false;
    if ((event.type === "pointerenter" || event.type === "click") && this.tooltipPinned) {
      window.clearTimeout(this.tooltipTimer);
      this.tooltipTimer = window.setTimeout(() => {
        this.tooltipPinned = false;
        this._hideRegionTooltip();
      }, 2400);
    }
  }

  _hideRegionTooltip() {
    if (!this.tooltip) return;
    window.clearTimeout(this.tooltipTimer);
    this.tooltip.classList.remove("is-visible");
  }

  _bindInteractions() {
    // Fare tekerleği ile imleç odaklı zoom
    this.container.addEventListener("wheel", (e) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.25 : 1 / 1.25;
      this._zoomAtScreenPoint(this.scale * factor, e.clientX, e.clientY);
    }, { passive: false });

    // Fare ile 1:1 sürükle-kaydır
    this.container.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      this.isDragging = true;
      this.dragMoved = false;
      this.dragStartScreenX = e.clientX;
      this.dragStartScreenY = e.clientY;
      this.dragStartSvg = this._screenToSvg(e.clientX, e.clientY);
      this.dragStartTx = this.translateX;
      this.dragStartTy = this.translateY;
    });

    window.addEventListener("mousemove", (e) => {
      if (!this.isDragging) return;
      const dist = Math.hypot(e.clientX - this.dragStartScreenX, e.clientY - this.dragStartScreenY);
      if (dist > 5) {
        this.dragMoved = true;
      }
      if (this.scale > this.minScale) {
        const cur = this._screenToSvg(e.clientX, e.clientY);
        this.translateX = this.dragStartTx + (cur.x - this.dragStartSvg.x);
        this.translateY = this.dragStartTy + (cur.y - this.dragStartSvg.y);
        this._clampTransform();
        this._applyTransform();
      }
    });

    window.addEventListener("mouseup", () => {
      if (this.isDragging && this.dragMoved) {
        this.suppressClickUntil = Date.now() + 120;
      }
      this.isDragging = false;
      setTimeout(() => { this.dragMoved = false; }, 30);
    });

    // Dokunmatik 1:1 sürükleme, parmak odaklı pinch-zoom & çift dokunuş zoom
    this.container.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) {
        const t = e.touches[0];
        this.isDragging = true;
        this.isPinching = false;
        this.dragMoved = false;
        this.dragStartScreenX = t.clientX;
        this.dragStartScreenY = t.clientY;
        this.dragStartSvg = this._screenToSvg(t.clientX, t.clientY);
        this.dragStartTx = this.translateX;
        this.dragStartTy = this.translateY;
      } else if (e.touches.length === 2) {
        this.isDragging = false;
        this.isPinching = true;
        this.dragMoved = true;
        this.lastTapTime = 0;
        this.lastPinchDist = this._getPinchDist(e.touches);
        this.lastPinchMid = this._getPinchMid(e.touches);
      }
    }, { passive: true });

    this.container.addEventListener("touchmove", (e) => {
      if (e.touches.length === 1 && this.isDragging && !this.isPinching) {
        const t = e.touches[0];
        const screenDist = Math.hypot(
          t.clientX - this.dragStartScreenX,
          t.clientY - this.dragStartScreenY
        );
        if (screenDist > 10) {
          this.dragMoved = true;
        }
        if (this.scale > this.minScale) {
          e.preventDefault();
          const cur = this._screenToSvg(t.clientX, t.clientY);
          this.translateX = this.dragStartTx + (cur.x - this.dragStartSvg.x);
          this.translateY = this.dragStartTy + (cur.y - this.dragStartSvg.y);
          this._clampTransform();
          this._applyTransform();
        }
      } else if (e.touches.length === 2) {
        e.preventDefault();
        const dist = this._getPinchDist(e.touches);
        const mid = this._getPinchMid(e.touches);
        if (!this.lastPinchDist || !this.lastPinchMid) {
          this.lastPinchDist = dist;
          this.lastPinchMid = mid;
          return;
        }

        const oldSvg = this._screenToSvg(this.lastPinchMid.x, this.lastPinchMid.y);
        const newSvg = this._screenToSvg(mid.x, mid.y);
        const newScale = this._clampScale(this.scale * (dist / this.lastPinchDist));
        const ratio = newScale / this.scale;

        this.translateX = newSvg.x - (oldSvg.x - this.translateX) * ratio;
        this.translateY = newSvg.y - (oldSvg.y - this.translateY) * ratio;
        this.scale = newScale;

        this._clampTransform();
        this._applyTransform();

        this.lastPinchDist = dist;
        this.lastPinchMid = mid;
      }
    }, { passive: false });

    const handleTouchEnd = (e) => {
      if (e.touches.length === 1 && this.isPinching) {
        // İki parmaktan tek parmağa geçişte zıplamayı önle
        const t = e.touches[0];
        this.isPinching = false;
        this.isDragging = true;
        this.dragMoved = true;
        this.suppressClickUntil = Date.now() + 300;
        this.lastPinchDist = null;
        this.lastPinchMid = null;
        this.dragStartScreenX = t.clientX;
        this.dragStartScreenY = t.clientY;
        this.dragStartSvg = this._screenToSvg(t.clientX, t.clientY);
        this.dragStartTx = this.translateX;
        this.dragStartTy = this.translateY;
        return;
      }

      if (e.touches.length === 0) {
        const wasTap = !this.dragMoved && !this.isPinching && e.changedTouches.length === 1;
        if (this.dragMoved || this.isPinching) {
          this.suppressClickUntil = Date.now() + 280;
        }
        this.isDragging = false;
        this.isPinching = false;
        this.lastPinchDist = null;
        this.lastPinchMid = null;

        if (wasTap) {
          const t = e.changedTouches[0];
          const now = Date.now();
          const tapDist = Math.hypot(t.clientX - this.lastTapX, t.clientY - this.lastTapY);
          if (now - this.lastTapTime < 280 && tapDist < 36) {
            e.preventDefault();
            this.suppressClickUntil = now + 350;
            this.lastTapTime = 0;
            if (this.scale < 1.4) {
              this._zoomAtScreenPoint(2.6, t.clientX, t.clientY);
            } else {
              this.resetZoom();
            }
          } else {
            this.lastTapTime = now;
            this.lastTapX = t.clientX;
            this.lastTapY = t.clientY;
          }
        }

        setTimeout(() => { this.dragMoved = false; }, 60);
      }
    };

    this.container.addEventListener("touchend", handleTouchEnd, { passive: false });
    this.container.addEventListener("touchcancel", handleTouchEnd, { passive: false });
  }

  _getPinchDist(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  }

  _getPinchMid(touches) {
    return {
      x: (touches[0].clientX + touches[1].clientX) / 2,
      y: (touches[0].clientY + touches[1].clientY) / 2,
    };
  }
}
