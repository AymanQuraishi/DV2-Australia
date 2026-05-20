Data notes
==========
This project uses rounded values for visual storytelling in FIT2179 Data Visualisation 2.

Main generation/fuel-mix data:
- DCCEEW / energy.gov.au, Australian Energy Statistics Table O, Electricity generation by fuel type 2023-24 and 2024.
- DCCEEW / energy.gov.au, Australian electricity generation fuel mix calendar year 2024 chart.

Market/price context:
- AEMO Aggregated Price and Demand Data page explains that files provide regional price and demand data by month in CSV format.
- AEMO Quarterly Energy Dynamics 2024 public summaries and related public reporting are used for the 2024 NEM average spot price context and Q4 regional examples.
- AER industry chart page identifies quarterly volume-weighted average spot prices as sourced from AER/AEMO.

Map fix:
- australia-states-valued.geojson stores the renewable share directly in each feature property.
- This avoids broken lookup joins between CSV state names and GeoJSON state names.
- A separate state_tile_map.csv is also included as a reliable tile-map fallback.

How to run:
1. Do not double-click index.html.
2. Open the folder in VS Code.
3. Right-click index.html and choose Open with Live Server.
4. Or run: python -m http.server 8000
5. Open: http://localhost:8000
