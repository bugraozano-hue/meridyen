// Etkileşimli SVG Harita Motoru (Zoom, Pan, Katmanlar, Önizleme & Puan Vurgulama)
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
    this.scale = 1;
    this.translateX = 0;
    this.translateY = 0;
    this.isDragging = false;
    this.dragMoved = false;
    this.startX = 0;
    this.startY = 0;
    this.lastPinchDist = null;

    this.viewportGroup = null;
    this.tooltip = null;
    this.tooltipTimer = null;
    this.tooltipPinned = false;
    this.lastPointerType = null;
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

        // Tıklama / Dokunma seçimi (sürükleme yoksa)
        g.addEventListener("click", (e) => {
          if (this.dragMoved) return;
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

    // Merkezleme
    const vb = this.mapData.viewBox.split(" ").map(Number);
    const centerX = vb[0] + vb[2] / 2;
    const centerY = vb[1] + vb[3] / 2;
    this.scale = 2.4;
    this.translateX = centerX - region.labelX * this.scale;
    this.translateY = centerY - region.labelY * this.scale;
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
    this.scale = Math.min(4.5, +(this.scale * 1.3).toFixed(2));
    this._applyTransform();
  }

  zoomOut() {
    this.scale = Math.max(1, +(this.scale / 1.3).toFixed(2));
    if (this.scale === 1) {
      this.translateX = 0;
      this.translateY = 0;
    }
    this._applyTransform();
  }

  resetZoom() {
    this.scale = 1;
    this.translateX = 0;
    this.translateY = 0;
    this._applyTransform();
  }

  _applyTransform() {
    if (!this.viewportGroup) return;
    this.viewportGroup.setAttribute(
      "transform",
      `translate(${this.translateX}, ${this.translateY}) scale(${this.scale})`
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
    // Fare tekerleği zoom
    this.container.addEventListener("wheel", (e) => {
      e.preventDefault();
      if (e.deltaY < 0) this.zoomIn();
      else this.zoomOut();
    }, { passive: false });

    // Fare ile sürükle-kaydır
    this.container.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      this.isDragging = true;
      this.dragMoved = false;
      this.startX = e.clientX - this.translateX;
      this.startY = e.clientY - this.translateY;
    });

    window.addEventListener("mousemove", (e) => {
      if (!this.isDragging) return;
      const dx = e.clientX - this.startX;
      const dy = e.clientY - this.startY;
      if (Math.abs(dx - this.translateX) > 4 || Math.abs(dy - this.translateY) > 4) {
        this.dragMoved = true;
      }
      this.translateX = dx;
      this.translateY = dy;
      this._applyTransform();
    });

    window.addEventListener("mouseup", () => {
      this.isDragging = false;
      setTimeout(() => { this.dragMoved = false; }, 30);
    });

    // Dokunmatik sürükleme & pinch-zoom
    this.container.addEventListener("touchstart", (e) => {
      if (e.touches.length === 1) {
        this.isDragging = true;
        this.dragMoved = false;
        this.startX = e.touches[0].clientX - this.translateX;
        this.startY = e.touches[0].clientY - this.translateY;
      } else if (e.touches.length === 2) {
        this.isDragging = false;
        this.lastPinchDist = this._getPinchDist(e.touches);
      }
    }, { passive: true });

    this.container.addEventListener("touchmove", (e) => {
      if (e.touches.length === 1 && this.isDragging) {
        const dx = e.touches[0].clientX - this.startX;
        const dy = e.touches[0].clientY - this.startY;
        if (Math.abs(dx - this.translateX) > 6 || Math.abs(dy - this.translateY) > 6) {
          this.dragMoved = true;
        }
        this.translateX = dx;
        this.translateY = dy;
        this._applyTransform();
      } else if (e.touches.length === 2 && this.lastPinchDist) {
        e.preventDefault();
        const dist = this._getPinchDist(e.touches);
        const ratio = dist / this.lastPinchDist;
        this.scale = Math.min(4.5, Math.max(1, +(this.scale * ratio).toFixed(2)));
        this.lastPinchDist = dist;
        this._applyTransform();
      }
    }, { passive: false });

    this.container.addEventListener("touchend", () => {
      this.isDragging = false;
      this.lastPinchDist = null;
      setTimeout(() => { this.dragMoved = false; }, 40);
    });
  }

  _getPinchDist(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  }
}
