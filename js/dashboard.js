/* ============================================
   StarTrek — Dashboard Logic
   Map, Charts, Filters, What-If
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ================================================================
  // DATA — Simulated CPCB stations with AQI readings
  // ================================================================
  const stations = [
    { id: 1, name: 'ITO, Delhi', lat: 28.6289, lng: 77.2409, aqi: 312, pm25: 185, no2: 68, so2: 22, co: 3.1, o3: 42, hcho: 12.4, category: 'Very Poor' },
    { id: 2, name: 'Anand Vihar, Delhi', lat: 28.6466, lng: 77.3164, aqi: 378, pm25: 234, no2: 82, so2: 28, co: 4.2, o3: 38, hcho: 15.1, category: 'Severe' },
    { id: 3, name: 'RK Puram, Delhi', lat: 28.5637, lng: 77.1869, aqi: 289, pm25: 165, no2: 62, so2: 18, co: 2.8, o3: 45, hcho: 11.2, category: 'Very Poor' },
    { id: 4, name: 'Lucknow', lat: 26.8467, lng: 80.9462, aqi: 245, pm25: 132, no2: 55, so2: 20, co: 2.4, o3: 50, hcho: 9.8, category: 'Poor' },
    { id: 5, name: 'Patna', lat: 25.6093, lng: 85.1376, aqi: 267, pm25: 148, no2: 58, so2: 24, co: 2.7, o3: 48, hcho: 10.5, category: 'Very Poor' },
    { id: 6, name: 'Kolkata', lat: 22.5726, lng: 88.3639, aqi: 178, pm25: 92, no2: 45, so2: 16, co: 1.9, o3: 55, hcho: 7.8, category: 'Moderate' },
    { id: 7, name: 'Mumbai', lat: 19.0760, lng: 72.8777, aqi: 142, pm25: 72, no2: 38, so2: 12, co: 1.6, o3: 60, hcho: 6.5, category: 'Moderate' },
    { id: 8, name: 'Chennai', lat: 13.0827, lng: 80.2707, aqi: 98, pm25: 48, no2: 32, so2: 10, co: 1.2, o3: 65, hcho: 5.2, category: 'Satisfactory' },
    { id: 9, name: 'Bengaluru', lat: 12.9716, lng: 77.5946, aqi: 85, pm25: 38, no2: 28, so2: 8, co: 1.0, o3: 68, hcho: 4.8, category: 'Satisfactory' },
    { id: 10, name: 'Hyderabad', lat: 17.3850, lng: 78.4867, aqi: 112, pm25: 55, no2: 35, so2: 14, co: 1.4, o3: 58, hcho: 5.9, category: 'Moderate' },
    { id: 11, name: 'Ahmedabad', lat: 23.0225, lng: 72.5714, aqi: 168, pm25: 85, no2: 42, so2: 18, co: 1.8, o3: 52, hcho: 7.2, category: 'Moderate' },
    { id: 12, name: 'Pune', lat: 18.5204, lng: 73.8567, aqi: 75, pm25: 32, no2: 25, so2: 7, co: 0.9, o3: 70, hcho: 4.1, category: 'Satisfactory' },
    { id: 13, name: 'Jaipur', lat: 26.9124, lng: 75.7873, aqi: 195, pm25: 105, no2: 48, so2: 15, co: 2.1, o3: 46, hcho: 8.5, category: 'Poor' },
    { id: 14, name: 'Kanpur', lat: 26.4499, lng: 80.3319, aqi: 298, pm25: 172, no2: 65, so2: 26, co: 3.0, o3: 40, hcho: 11.8, category: 'Very Poor' },
    { id: 15, name: 'Varanasi', lat: 25.3176, lng: 83.0065, aqi: 256, pm25: 140, no2: 56, so2: 22, co: 2.6, o3: 47, hcho: 10.2, category: 'Very Poor' },
    { id: 16, name: 'Chandigarh', lat: 30.7333, lng: 76.7794, aqi: 132, pm25: 65, no2: 35, so2: 12, co: 1.5, o3: 62, hcho: 6.0, category: 'Moderate' },
    { id: 17, name: 'Bhopal', lat: 23.2599, lng: 77.4126, aqi: 125, pm25: 60, no2: 33, so2: 11, co: 1.4, o3: 63, hcho: 5.8, category: 'Moderate' },
    { id: 18, name: 'Guwahati', lat: 26.1445, lng: 91.7362, aqi: 92, pm25: 44, no2: 30, so2: 9, co: 1.1, o3: 66, hcho: 8.1, category: 'Satisfactory' },
    { id: 19, name: 'Thiruvananthapuram', lat: 8.5241, lng: 76.9366, aqi: 52, pm25: 20, no2: 18, so2: 5, co: 0.6, o3: 75, hcho: 3.2, category: 'Good' },
    { id: 20, name: 'Visakhapatnam', lat: 17.6868, lng: 83.2185, aqi: 88, pm25: 40, no2: 29, so2: 10, co: 1.1, o3: 67, hcho: 5.0, category: 'Satisfactory' },
  ];

  // HCHO hotspot clusters (simulated DBSCAN output)
  const hchoHotspots = [
    { lat: 28.8, lng: 76.5, radius: 45000, intensity: 0.9, label: 'Punjab Stubble Zone' },
    { lat: 29.5, lng: 77.8, radius: 35000, intensity: 0.85, label: 'Haryana Burning' },
    { lat: 27.5, lng: 80.0, radius: 40000, intensity: 0.7, label: 'UP Sugarcane Belt' },
    { lat: 24.0, lng: 85.5, radius: 30000, intensity: 0.6, label: 'Jharkhand Forest Fires' },
    { lat: 22.0, lng: 79.0, radius: 25000, intensity: 0.5, label: 'Central India Fires' },
    { lat: 15.5, lng: 79.5, radius: 20000, intensity: 0.45, label: 'AP Agriculture' },
  ];

  // Fire points (simulated FIRMS data)
  const firePoints = [
    { lat: 29.1, lng: 76.2 }, { lat: 29.3, lng: 76.8 }, { lat: 28.9, lng: 76.5 },
    { lat: 29.5, lng: 77.1 }, { lat: 28.7, lng: 76.9 }, { lat: 29.8, lng: 77.5 },
    { lat: 30.1, lng: 76.4 }, { lat: 29.0, lng: 77.3 }, { lat: 28.5, lng: 77.0 },
    { lat: 29.2, lng: 76.6 }, { lat: 30.3, lng: 76.7 }, { lat: 29.7, lng: 77.8 },
    { lat: 27.8, lng: 80.2 }, { lat: 27.2, lng: 79.8 }, { lat: 27.5, lng: 80.5 },
    { lat: 23.8, lng: 85.2 }, { lat: 24.2, lng: 85.8 }, { lat: 23.5, lng: 85.5 },
    { lat: 22.3, lng: 79.2 }, { lat: 21.8, lng: 78.8 }, { lat: 22.5, lng: 79.5 },
  ];

  // ================================================================
  // MAP INITIALIZATION
  // ================================================================
  const map = L.map('map', {
    center: [22.5, 79.0],
    zoom: 5,
    zoomControl: false,
    attributionControl: false,
  });

  // Clean light map — Apple Maps aesthetic
  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 18,
    subdomains: 'abcd',
  }).addTo(map);

  // Zoom control position
  L.control.zoom({ position: 'bottomright' }).addTo(map);

  // Attribution
  L.control.attribution({ position: 'bottomright', prefix: false })
    .addAttribution('© <a href="https://carto.com/">CARTO</a> | StarTrek')
    .addTo(map);

  // ---- India country + state borders (black lines) ----
  // Country boundary
  fetch('https://raw.githubusercontent.com/datameet/maps/master/Country/india-composite.geojson')
    .then(r => r.json())
    .then(data => {
      L.geoJSON(data, {
        style: {
          color: '#1d1d1f',
          weight: 1.0,
          fillColor: 'transparent',
          fillOpacity: 0,
          opacity: 0.5,
        },
      }).addTo(map);
    })
    .catch(() => {});

  // State borders
  fetch('https://raw.githubusercontent.com/geohacker/india/master/state/india_state.geojson')
    .then(r => r.json())
    .then(data => {
      L.geoJSON(data, {
        style: {
          color: '#1d1d1f',
          weight: 0.7,
          fillColor: 'transparent',
          fillOpacity: 0,
          opacity: 0.35,
        },
      }).addTo(map);
    })
    .catch(() => {});

  // ---- AQI color helpers (Apple-standard palette) ----
  function getAqiColor(aqi) {
    if (aqi <= 50) return '#34c759';
    if (aqi <= 100) return '#8e8e93';
    if (aqi <= 200) return '#636366';
    if (aqi <= 300) return '#3a3a3c';
    if (aqi <= 400) return '#1d1d1f';
    return '#000000';
  }

  function getAqiCategory(aqi) {
    if (aqi <= 50) return 'Good';
    if (aqi <= 100) return 'Satisfactory';
    if (aqi <= 200) return 'Moderate';
    if (aqi <= 300) return 'Poor';
    if (aqi <= 400) return 'Very Poor';
    return 'Severe';
  }

  // ================================================================
  // MAP LAYERS
  // ================================================================

  // --- AQI Heatmap (using colored circles as proxy) ---
  const aqiLayer = L.layerGroup();
  stations.forEach(s => {
    const color = getAqiColor(s.aqi);

    // Heatmap circle (large, subtle)
    L.circle([s.lat, s.lng], {
      radius: 35000,
      color: 'transparent',
      fillColor: '#1d1d1f',
      fillOpacity: Math.min(0.15, s.aqi / 2500),
      interactive: false,
    }).addTo(aqiLayer);

    // Station marker — clean Apple dot
    const marker = L.circleMarker([s.lat, s.lng], {
      radius: 6,
      color: '#ffffff',
      fillColor: '#1d1d1f',
      fillOpacity: 0.85,
      weight: 2,
      className: 'station-marker',
    }).addTo(aqiLayer);

    marker.bindPopup(`
      <div class="popup-title">${s.name}</div>
      <div class="popup-aqi" style="background:#f5f5f7; color:#1d1d1f; border:1px solid #e5e5ea;">
        AQI ${s.aqi} — ${s.category}
      </div>
      <div class="popup-detail">
        <div>PM2.5: <strong>${s.pm25} µg/m³</strong></div>
        <div>NO₂: ${s.no2} µg/m³ · SO₂: ${s.so2} µg/m³</div>
        <div>CO: ${s.co} mg/m³ · O₃: ${s.o3} µg/m³</div>
        <div>HCHO: ${s.hcho} ×10¹⁵ molec/cm²</div>
      </div>
    `);

    marker.on('click', () => selectStation(s));
  });
  aqiLayer.addTo(map);

  // --- HCHO Hotspot Layer ---
  const hchoLayer = L.layerGroup();
  hchoHotspots.forEach(h => {
    L.circle([h.lat, h.lng], {
      radius: h.radius,
      color: '#1d1d1f',
      fillColor: '#1d1d1f',
      fillOpacity: h.intensity * 0.12,
      weight: 1,
      opacity: 0.3,
      dashArray: '6 4',
    }).addTo(hchoLayer);

    L.marker([h.lat, h.lng], {
      icon: L.divIcon({
        className: 'hcho-label',
        html: `<div style="background:#ffffff;border:1px solid #d2d2d7;color:#1d1d1f;padding:3px 10px;border-radius:8px;font-size:11px;font-weight:600;white-space:nowrap;font-family:'Inter',-apple-system,sans-serif;box-shadow:0 1px 4px rgba(0,0,0,0.08);">${h.label}</div>`,
        iconSize: null,
      }),
    }).addTo(hchoLayer);
  });

  // --- Fire Overlay Layer ---
  const fireLayer = L.layerGroup();
  firePoints.forEach(f => {
    L.circleMarker([f.lat, f.lng], {
      radius: 4,
      color: '#ffffff',
      fillColor: '#1d1d1f',
      fillOpacity: 0.7,
      weight: 1.5,
    }).addTo(fireLayer);

    // Fire subtle ring
    L.circleMarker([f.lat, f.lng], {
      radius: 10,
      color: 'transparent',
      fillColor: '#1d1d1f',
      fillOpacity: 0.06,
    }).addTo(fireLayer);
  });

  // ================================================================
  // LAYER TOGGLES
  // ================================================================
  const layerToggles = document.querySelectorAll('.layer-toggle');
  const layers = {
    aqi: { layer: aqiLayer, active: true },
    hcho: { layer: hchoLayer, active: false },
    fire: { layer: fireLayer, active: false },
  };

  layerToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
      const layerName = toggle.dataset.layer;
      const layerData = layers[layerName];
      if (!layerData) return;

      layerData.active = !layerData.active;
      toggle.classList.toggle('active', layerData.active);

      if (layerData.active) {
        map.addLayer(layerData.layer);
      } else {
        map.removeLayer(layerData.layer);
      }
    });
  });

  // ================================================================
  // SIDEBAR — Station selector
  // ================================================================
  const stationList = document.getElementById('station-list');
  let selectedStation = stations[0];

  function renderStationList() {
    if (!stationList) return;
    stationList.innerHTML = stations.map(s => `
      <div class="station-item ${s.id === selectedStation.id ? 'active' : ''}" data-id="${s.id}">
        <span>${s.name}</span>
        <span class="station-aqi-badge" style="background:#f5f5f7; color:#1d1d1f;">
          ${s.aqi}
        </span>
      </div>
    `).join('');

    stationList.querySelectorAll('.station-item').forEach(item => {
      item.addEventListener('click', () => {
        const station = stations.find(s => s.id === parseInt(item.dataset.id));
        if (station) selectStation(station);
      });
    });
  }

  function selectStation(station) {
    selectedStation = station;
    renderStationList();
    updateTimeSeries(station);
    map.flyTo([station.lat, station.lng], 8, { duration: 1 });
  }

  renderStationList();

  // ================================================================
  // SIDEBAR — AQI Summary Cards
  // ================================================================
  function updateAqiSummary() {
    const counts = { good: 0, moderate: 0, poor: 0, severe: 0 };
    stations.forEach(s => {
      if (s.aqi <= 100) counts.good++;
      else if (s.aqi <= 200) counts.moderate++;
      else if (s.aqi <= 300) counts.poor++;
      else counts.severe++;
    });

    const els = {
      good: document.getElementById('aqi-good-count'),
      moderate: document.getElementById('aqi-mod-count'),
      poor: document.getElementById('aqi-poor-count'),
      severe: document.getElementById('aqi-severe-count'),
    };

    if (els.good) els.good.textContent = counts.good;
    if (els.moderate) els.moderate.textContent = counts.moderate;
    if (els.poor) els.poor.textContent = counts.poor;
    if (els.severe) els.severe.textContent = counts.severe;
  }

  updateAqiSummary();

  // ================================================================
  // CHART — Time Series (Predicted vs Observed)
  // ================================================================
  let timeSeriesChart = null;

  function generateTimeSeriesData(station) {
    const hours = 24;
    const labels = [];
    const observed = [];
    const predicted = [];

    for (let i = 0; i < hours; i++) {
      labels.push(`${String(i).padStart(2, '0')}:00`);
      const base = station.pm25;
      // Diurnal pattern: peaks at morning (8-10) and evening (18-21)
      const morningPeak = Math.exp(-0.5 * Math.pow((i - 9) / 2, 2)) * 40;
      const eveningPeak = Math.exp(-0.5 * Math.pow((i - 20) / 2.5, 2)) * 50;
      const noise = (Math.random() - 0.5) * 20;
      const obs = Math.max(10, base * 0.6 + morningPeak + eveningPeak + noise);
      const pred = obs + (Math.random() - 0.5) * 15; // Model prediction close to observed

      observed.push(Math.round(obs));
      predicted.push(Math.round(Math.max(5, pred)));
    }

    return { labels, observed, predicted };
  }

  function updateTimeSeries(station) {
    const canvas = document.getElementById('timeseries-chart');
    if (!canvas) return;

    const data = generateTimeSeriesData(station);

    if (timeSeriesChart) {
      timeSeriesChart.data.labels = data.labels;
      timeSeriesChart.data.datasets[0].data = data.observed;
      timeSeriesChart.data.datasets[1].data = data.predicted;
      timeSeriesChart.update('none');
    } else {
      const ctx = canvas.getContext('2d');
      timeSeriesChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: data.labels,
          datasets: [
            {
              label: 'CPCB Observed',
              data: data.observed,
              borderColor: '#1d1d1f',
              backgroundColor: 'rgba(29, 29, 31, 0.06)',
              fill: true,
              tension: 0.4,
              pointRadius: 0,
              pointHoverRadius: 4,
              borderWidth: 2,
            },
            {
              label: 'CNN-LSTM Predicted',
              data: data.predicted,
              borderColor: '#86868b',
              backgroundColor: 'rgba(134, 134, 139, 0.04)',
              fill: true,
              tension: 0.4,
              pointRadius: 0,
              pointHoverRadius: 4,
              borderWidth: 1.5,
              borderDash: [5, 3],
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          plugins: {
            legend: { display: false },
            tooltip: {
              backgroundColor: '#1d1d1f',
              borderColor: '#3a3a3c',
              borderWidth: 0,
              titleFont: { family: "'Space Grotesk', -apple-system, sans-serif", size: 12 },
              bodyFont: { family: "'Inter', -apple-system, sans-serif", size: 11 },
              titleColor: '#ffffff',
              bodyColor: '#d2d2d7',
              padding: 10,
              cornerRadius: 10,
              displayColors: true,
              callbacks: {
                label: (ctx) => `${ctx.dataset.label}: ${ctx.raw} µg/m³`,
              },
            },
          },
          scales: {
            x: {
              grid: { color: '#e5e5ea', drawBorder: false },
              ticks: {
                color: '#86868b',
                font: { family: "'Inter', -apple-system, sans-serif", size: 9 },
                maxTicksLimit: 8,
              },
            },
            y: {
              grid: { color: '#e5e5ea', drawBorder: false },
              ticks: {
                color: '#86868b',
                font: { family: "'Inter', -apple-system, sans-serif", size: 9 },
                callback: (v) => v + '',
              },
            },
          },
        },
      });
    }

    // Update metrics
    updateMetrics(data);
  }

  // ================================================================
  // SIDEBAR — Model Metrics
  // ================================================================
  function updateMetrics(data) {
    // Calculate RMSE, R², MAE
    let sumSqErr = 0, sumAbsErr = 0;
    let meanObs = data.observed.reduce((a, b) => a + b, 0) / data.observed.length;
    let ssTot = 0, ssRes = 0;

    for (let i = 0; i < data.observed.length; i++) {
      const err = data.predicted[i] - data.observed[i];
      sumSqErr += err * err;
      sumAbsErr += Math.abs(err);
      ssTot += (data.observed[i] - meanObs) * (data.observed[i] - meanObs);
      ssRes += err * err;
    }

    const rmse = Math.sqrt(sumSqErr / data.observed.length);
    const r2 = Math.max(0, 1 - ssRes / ssTot);
    const mae = sumAbsErr / data.observed.length;

    const rmseEl = document.getElementById('metric-rmse');
    const r2El = document.getElementById('metric-r2');
    const maeEl = document.getElementById('metric-mae');

    if (rmseEl) rmseEl.textContent = rmse.toFixed(1);
    if (r2El) r2El.textContent = r2.toFixed(2);
    if (maeEl) maeEl.textContent = mae.toFixed(1);

    // Update bars
    const rmseFill = document.getElementById('rmse-fill');
    const r2Fill = document.getElementById('r2-fill');
    const maeFill = document.getElementById('mae-fill');

    if (rmseFill) rmseFill.style.width = `${Math.min(100, (1 - rmse / 50) * 100)}%`;
    if (r2Fill) r2Fill.style.width = `${r2 * 100}%`;
    if (maeFill) maeFill.style.width = `${Math.min(100, (1 - mae / 30) * 100)}%`;
  }

  // Init chart with first station
  updateTimeSeries(selectedStation);

  // ================================================================
  // BOTTOM — Seasonal Calendar
  // ================================================================
  function renderSeasonalCalendar() {
    const container = document.getElementById('season-calendar');
    if (!container) return;

    const months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
    // HCHO intensity by month (relative, 0-1) — peaks during burning seasons
    const intensity = [0.3, 0.25, 0.35, 0.65, 0.55, 0.3, 0.25, 0.2, 0.4, 0.9, 0.95, 0.45];

    container.innerHTML = months.map((m, i) => {
      const height = 20 + intensity[i] * 80;
      const color = intensity[i] > 0.7
        ? `rgba(239, 68, 68, ${0.4 + intensity[i] * 0.5})`
        : intensity[i] > 0.4
          ? `rgba(245, 158, 11, ${0.3 + intensity[i] * 0.5})`
          : `rgba(6, 182, 212, ${0.2 + intensity[i] * 0.4})`;
      return `<div class="season-bar" style="height:${height}px;background:${color};" data-month="${m}" title="${months[i]}: HCHO intensity ${(intensity[i] * 100).toFixed(0)}%"></div>`;
    }).join('');
  }

  renderSeasonalCalendar();

  // ================================================================
  // BOTTOM — What-If Scenario
  // ================================================================
  const fireSlider = document.getElementById('fire-multiplier');
  const windSlider = document.getElementById('wind-speed');
  const fireValue = document.getElementById('fire-multiplier-value');
  const windValue = document.getElementById('wind-speed-value');
  const whatifBtn = document.getElementById('whatif-simulate');

  if (fireSlider) {
    fireSlider.addEventListener('input', () => {
      if (fireValue) fireValue.textContent = fireSlider.value + '×';
    });
  }

  if (windSlider) {
    windSlider.addEventListener('input', () => {
      if (windValue) windValue.textContent = windSlider.value + ' m/s';
    });
  }

  if (whatifBtn) {
    whatifBtn.addEventListener('click', () => {
      const multiplier = parseFloat(fireSlider?.value || 1);
      const wind = parseFloat(windSlider?.value || 5);

      // Simulate: increase HCHO hotspot intensities
      hchoHotspots.forEach(h => {
        h.intensity = Math.min(1, h.intensity * multiplier * (1 + (10 - wind) * 0.02));
      });

      // Re-render HCHO layer
      hchoLayer.clearLayers();
      hchoHotspots.forEach(h => {
        L.circle([h.lat, h.lng], {
          radius: h.radius * (1 + (multiplier - 1) * 0.3),
          color: '#1d1d1f',
          fillColor: '#1d1d1f',
          fillOpacity: h.intensity * 0.15,
          weight: 1,
          opacity: 0.4,
          dashArray: '6 4',
        }).addTo(hchoLayer);

        L.marker([h.lat, h.lng], {
          icon: L.divIcon({
            className: 'hcho-label',
            html: `<div style="background:#ffffff;border:1px solid #d2d2d7;color:#1d1d1f;padding:3px 10px;border-radius:8px;font-size:11px;font-weight:600;white-space:nowrap;font-family:'Inter',-apple-system,sans-serif;box-shadow:0 1px 4px rgba(0,0,0,0.08);">${h.label}</div>`,
            iconSize: null,
          }),
        }).addTo(hchoLayer);
      });

      // Flash effect on button — Apple style
      whatifBtn.textContent = '✓ Done';
      whatifBtn.style.background = '#34c759';
      whatifBtn.style.color = '#ffffff';
      setTimeout(() => {
        whatifBtn.textContent = 'Run Scenario';
        whatifBtn.style.background = '';
        whatifBtn.style.color = '';
      }, 1500);

      // Ensure HCHO layer is visible
      if (!layers.hcho.active) {
        layers.hcho.active = true;
        map.addLayer(hchoLayer);
        document.querySelector('[data-layer="hcho"]')?.classList.add('active');
      }
    });
  }

  // ================================================================
  // CONTROLS — Date & Pollutant
  // ================================================================
  const dateInput = document.getElementById('date-picker');
  const pollutantSelect = document.getElementById('pollutant-select');

  if (dateInput) {
    dateInput.value = '2025-11-01'; // Default: post-Diwali
  }

  if (pollutantSelect) {
    pollutantSelect.addEventListener('change', () => {
      // Future: update map layer based on selected pollutant
      console.log('Pollutant changed:', pollutantSelect.value);
    });
  }

  // ================================================================
  // LIVE CLOCK
  // ================================================================
  function updateClock() {
    const el = document.getElementById('live-time');
    if (el) {
      const now = new Date();
      el.textContent = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
  }
  setInterval(updateClock, 1000);
  updateClock();

  console.log('🛰️ StarTrek Dashboard — initialized');
});
