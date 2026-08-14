/* ==========================================================================
   Sneha Pal — GeoAI Interactive Hazard & GIS Simulation Engine
   Canvas-based spatial visualizer for FIRMS Wildfire, FWI, NDVI & Urban Heat
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initGeoAISimulation();
});

function initGeoAISimulation() {
  const canvas = document.getElementById('geoaiCanvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let currentMode = 'wildfire';
  let animationFrameId;
  let time = 0;

  // Mouse coordinate tracker
  let mousePos = { x: 0, y: 0 };
  let simulatedCoords = { lat: "26.8467° N", lon: "80.9462° E", fwi: "48.2 (Extreme)" };

  function resizeCanvas() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  // Tab control listeners
  const tabs = document.querySelectorAll('.sim-tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentMode = tab.getAttribute('data-mode');
      updateOverlayText();
    });
  });

  // Track mouse over canvas
  canvas.addEventListener('mousemove', (e) => {
    const rect = canvas.getBoundingClientRect();
    mousePos.x = e.clientX - rect.left;
    mousePos.y = e.clientY - rect.top;

    // Convert pixels to relative lat/lon demo readouts
    const lat = (26.8000 + (1 - mousePos.y / canvas.height) * 0.1000).toFixed(4);
    const lon = (80.9000 + (mousePos.x / canvas.width) * 0.1000).toFixed(4);
    
    document.getElementById('simLat').textContent = `${lat}° N`;
    document.getElementById('simLon').textContent = `${lon}° E`;

    if (currentMode === 'wildfire') {
      const fwiVal = Math.floor(25 + Math.random() * 35);
      document.getElementById('simMetricVal').textContent = `${fwiVal}.4 FWI`;
    } else if (currentMode === 'ndvi') {
      const ndviVal = (0.2 + (mousePos.x / canvas.width) * 0.6).toFixed(2);
      document.getElementById('simMetricVal').textContent = `NDVI ${ndviVal}`;
    } else if (currentMode === 'urbanheat') {
      const tempVal = (32 + (1 - mousePos.y / canvas.height) * 8).toFixed(1);
      document.getElementById('simMetricVal').textContent = `${tempVal}°C UHI`;
    }
  });

  // Particle systems for fire/wind vectors
  const particles = [];
  for (let i = 0; i < 60; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2.5 + 1,
      speedX: Math.random() * 1.5 + 0.5,
      speedY: (Math.random() - 0.5) * 0.8,
      alpha: Math.random() * 0.7 + 0.3
    });
  }

  // Draw loop
  function draw() {
    time += 0.02;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Grid Lines (Geospatial Coordinate Grid)
    drawGeoGrid();

    if (currentMode === 'wildfire') {
      drawWildfireLayer();
    } else if (currentMode === 'ndvi') {
      drawNDVILayer();
    } else if (currentMode === 'urbanheat') {
      drawUrbanHeatLayer();
    }

    animationFrameId = requestAnimationFrame(draw);
  }

  function drawGeoGrid() {
    ctx.strokeStyle = '#181a20';
    ctx.lineWidth = 1;

    const gridSize = 40;
    for (let x = 0; x < canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
  }

  /* Wildfire Layer Animation */
  function drawWildfireLayer() {
    // FIRMS Heat Clusters
    const clusters = [
      { x: canvas.width * 0.35, y: canvas.height * 0.45, r: 80 },
      { x: canvas.width * 0.65, y: canvas.height * 0.30, r: 110 },
      { x: canvas.width * 0.50, y: canvas.height * 0.70, r: 65 }
    ];

    clusters.forEach(c => {
      const pulseR = c.r + Math.sin(time * 3) * 12;
      const grad = ctx.createRadialGradient(c.x, c.y, 5, c.x, c.y, pulseR);
      grad.addColorStop(0, 'rgba(255, 133, 27, 0.9)');
      grad.addColorStop(0.4, 'rgba(230, 80, 10, 0.5)');
      grad.addColorStop(0.8, 'rgba(150, 30, 0, 0.15)');
      grad.addColorStop(1, 'transparent');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(c.x, c.y, pulseR, 0, Math.PI * 2);
      ctx.fill();

      // Contour Ring
      ctx.strokeStyle = 'rgba(255, 133, 27, 0.6)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });

    // Wind Particle Vectors
    ctx.fillStyle = 'rgba(255, 180, 80, 0.8)';
    particles.forEach(p => {
      p.x += p.speedX;
      p.y += p.speedY;
      if (p.x > canvas.width) p.x = 0;
      if (p.y < 0 || p.y > canvas.height) p.y = Math.random() * canvas.height;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });

    // Simulated Satellite FIRMS Hotspot Pins
    const pins = [
      { x: canvas.width * 0.35, y: canvas.height * 0.45, label: "FIRMS #401 — 42°C" },
      { x: canvas.width * 0.65, y: canvas.height * 0.30, label: "FIRMS #402 — 58°C" }
    ];
    pins.forEach(pin => {
      ctx.fillStyle = '#ff851b';
      ctx.beginPath();
      ctx.arc(pin.x, pin.y, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = '10px JetBrains Mono';
      ctx.fillStyle = '#ffffff';
      ctx.fillText(pin.label, pin.x + 10, pin.y + 4);
    });
  }

  /* NDVI Satellite Layer */
  function drawNDVILayer() {
    const cols = 20;
    const rows = 12;
    const cellW = canvas.width / cols;
    const cellH = canvas.height / rows;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const val = (Math.sin(r * 0.4 + time) + Math.cos(c * 0.4 + time)) * 0.5 + 0.5;
        // Orange to Dark Charcoal contrast mapping for false-color NDVI
        const alpha = 0.1 + val * 0.4;
        ctx.fillStyle = `rgba(255, 133, 27, ${alpha})`;
        ctx.fillRect(c * cellW + 1, r * cellH + 1, cellW - 2, cellH - 2);
      }
    }
  }

  /* Urban Heat Island Layer */
  function drawUrbanHeatLayer() {
    const centerX = canvas.width * 0.5;
    const centerY = canvas.height * 0.5;

    for (let radius = 220; radius > 20; radius -= 35) {
      const waveR = radius + Math.sin(time * 2 + radius * 0.05) * 8;
      ctx.strokeStyle = `rgba(255, 133, 27, ${0.15 + (220 - radius) / 300})`;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(centerX, centerY, waveR, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function updateOverlayText() {
    const labelEl = document.getElementById('simLayerName');
    if (!labelEl) return;
    if (currentMode === 'wildfire') labelEl.textContent = 'NASA FIRMS & FWI Wildfire Pipeline';
    if (currentMode === 'ndvi') labelEl.textContent = 'NDVI Satellite Vegetation Index (TorchGeo)';
    if (currentMode === 'urbanheat') labelEl.textContent = 'SUEWS Urban Heat Island Simulation';
  }

  draw();
}
