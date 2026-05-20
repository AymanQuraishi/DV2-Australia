const W = "container";

const DATA_FUEL_MIX_PERCENT_2024 = [{"StateAbbr": "NSW", "State": "New South Wales", "Fuel": "Coal", "SharePercent": 59.6}, {"StateAbbr": "NSW", "State": "New South Wales", "Fuel": "Natural gas", "SharePercent": 2.8}, {"StateAbbr": "NSW", "State": "New South Wales", "Fuel": "Oil", "SharePercent": 0.8}, {"StateAbbr": "NSW", "State": "New South Wales", "Fuel": "Hydro", "SharePercent": 4.0}, {"StateAbbr": "NSW", "State": "New South Wales", "Fuel": "Other renewables", "SharePercent": 32.8}, {"StateAbbr": "VIC", "State": "Victoria", "Fuel": "Coal", "SharePercent": 55.8}, {"StateAbbr": "VIC", "State": "Victoria", "Fuel": "Natural gas", "SharePercent": 3.3}, {"StateAbbr": "VIC", "State": "Victoria", "Fuel": "Oil", "SharePercent": 0.4}, {"StateAbbr": "VIC", "State": "Victoria", "Fuel": "Hydro", "SharePercent": 4.8}, {"StateAbbr": "VIC", "State": "Victoria", "Fuel": "Other renewables", "SharePercent": 35.7}, {"StateAbbr": "QLD", "State": "Queensland", "Fuel": "Coal", "SharePercent": 57.3}, {"StateAbbr": "QLD", "State": "Queensland", "Fuel": "Natural gas", "SharePercent": 12.4}, {"StateAbbr": "QLD", "State": "Queensland", "Fuel": "Oil", "SharePercent": 1.6}, {"StateAbbr": "QLD", "State": "Queensland", "Fuel": "Hydro", "SharePercent": 2.0}, {"StateAbbr": "QLD", "State": "Queensland", "Fuel": "Other renewables", "SharePercent": 26.6}, {"StateAbbr": "WA", "State": "Western Australia", "Fuel": "Coal", "SharePercent": 16.9}, {"StateAbbr": "WA", "State": "Western Australia", "Fuel": "Natural gas", "SharePercent": 59.1}, {"StateAbbr": "WA", "State": "Western Australia", "Fuel": "Oil", "SharePercent": 4.6}, {"StateAbbr": "WA", "State": "Western Australia", "Fuel": "Hydro", "SharePercent": 0.2}, {"StateAbbr": "WA", "State": "Western Australia", "Fuel": "Other renewables", "SharePercent": 19.3}, {"StateAbbr": "SA", "State": "South Australia", "Fuel": "Coal", "SharePercent": 0.0}, {"StateAbbr": "SA", "State": "South Australia", "Fuel": "Natural gas", "SharePercent": 24.2}, {"StateAbbr": "SA", "State": "South Australia", "Fuel": "Oil", "SharePercent": 1.6}, {"StateAbbr": "SA", "State": "South Australia", "Fuel": "Hydro", "SharePercent": 0.0}, {"StateAbbr": "SA", "State": "South Australia", "Fuel": "Other renewables", "SharePercent": 74.3}, {"StateAbbr": "TAS", "State": "Tasmania", "Fuel": "Coal", "SharePercent": 0.0}, {"StateAbbr": "TAS", "State": "Tasmania", "Fuel": "Natural gas", "SharePercent": 5.2}, {"StateAbbr": "TAS", "State": "Tasmania", "Fuel": "Oil", "SharePercent": 0.1}, {"StateAbbr": "TAS", "State": "Tasmania", "Fuel": "Hydro", "SharePercent": 70.8}, {"StateAbbr": "TAS", "State": "Tasmania", "Fuel": "Other renewables", "SharePercent": 23.9}, {"StateAbbr": "NT", "State": "Northern Territory", "Fuel": "Coal", "SharePercent": 0.0}, {"StateAbbr": "NT", "State": "Northern Territory", "Fuel": "Natural gas", "SharePercent": 83.0}, {"StateAbbr": "NT", "State": "Northern Territory", "Fuel": "Oil", "SharePercent": 9.5}, {"StateAbbr": "NT", "State": "Northern Territory", "Fuel": "Hydro", "SharePercent": 0.0}, {"StateAbbr": "NT", "State": "Northern Territory", "Fuel": "Other renewables", "SharePercent": 7.5}, {"StateAbbr": "AUS", "State": "Australia", "Fuel": "Coal", "SharePercent": 45.0}, {"StateAbbr": "AUS", "State": "Australia", "Fuel": "Natural gas", "SharePercent": 17.2}, {"StateAbbr": "AUS", "State": "Australia", "Fuel": "Oil", "SharePercent": 1.7}, {"StateAbbr": "AUS", "State": "Australia", "Fuel": "Hydro", "SharePercent": 5.0}, {"StateAbbr": "AUS", "State": "Australia", "Fuel": "Solar", "SharePercent": 18.0}, {"StateAbbr": "AUS", "State": "Australia", "Fuel": "Wind", "SharePercent": 12.0}, {"StateAbbr": "AUS", "State": "Australia", "Fuel": "Other renewables", "SharePercent": 1.1}];
const DATA_STATE_SUMMARY_2024 = [{"StateAbbr": "NSW", "State": "New South Wales", "RenewableShare": 36.8, "FossilShare": 63.2, "CoalShare": 59.6, "GasShare": 2.8, "OilShare": 0.8, "HydroShare": 4.0, "OtherRenewableShare": 32.8, "DominantFuel": "Coal", "TransitionStatus": "Mixed transition"}, {"StateAbbr": "VIC", "State": "Victoria", "RenewableShare": 40.5, "FossilShare": 59.5, "CoalShare": 55.8, "GasShare": 3.3, "OilShare": 0.4, "HydroShare": 4.8, "OtherRenewableShare": 35.7, "DominantFuel": "Coal", "TransitionStatus": "Mixed transition"}, {"StateAbbr": "QLD", "State": "Queensland", "RenewableShare": 28.6, "FossilShare": 71.3, "CoalShare": 57.3, "GasShare": 12.4, "OilShare": 1.6, "HydroShare": 2.0, "OtherRenewableShare": 26.6, "DominantFuel": "Coal", "TransitionStatus": "Fossil-heavy"}, {"StateAbbr": "WA", "State": "Western Australia", "RenewableShare": 19.5, "FossilShare": 80.6, "CoalShare": 16.9, "GasShare": 59.1, "OilShare": 4.6, "HydroShare": 0.2, "OtherRenewableShare": 19.3, "DominantFuel": "Natural gas", "TransitionStatus": "Fossil-heavy"}, {"StateAbbr": "SA", "State": "South Australia", "RenewableShare": 74.3, "FossilShare": 25.8, "CoalShare": 0.0, "GasShare": 24.2, "OilShare": 1.6, "HydroShare": 0.0, "OtherRenewableShare": 74.3, "DominantFuel": "Other renewables", "TransitionStatus": "Renewable leader"}, {"StateAbbr": "TAS", "State": "Tasmania", "RenewableShare": 94.7, "FossilShare": 5.3, "CoalShare": 0.0, "GasShare": 5.2, "OilShare": 0.1, "HydroShare": 70.8, "OtherRenewableShare": 23.9, "DominantFuel": "Hydro", "TransitionStatus": "Renewable leader"}, {"StateAbbr": "NT", "State": "Northern Territory", "RenewableShare": 7.5, "FossilShare": 92.5, "CoalShare": 0.0, "GasShare": 83.0, "OilShare": 9.5, "HydroShare": 0.0, "OtherRenewableShare": 7.5, "DominantFuel": "Natural gas", "TransitionStatus": "Fossil-heavy"}];
const DATA_RENEWABLE_VS_FOSSIL_SHARE_2024 = [{"StateAbbr": "NSW", "State": "New South Wales", "Category": "Renewable", "SharePercent": 36.8}, {"StateAbbr": "NSW", "State": "New South Wales", "Category": "Fossil fuel", "SharePercent": 63.2}, {"StateAbbr": "VIC", "State": "Victoria", "Category": "Renewable", "SharePercent": 40.5}, {"StateAbbr": "VIC", "State": "Victoria", "Category": "Fossil fuel", "SharePercent": 59.5}, {"StateAbbr": "QLD", "State": "Queensland", "Category": "Renewable", "SharePercent": 28.6}, {"StateAbbr": "QLD", "State": "Queensland", "Category": "Fossil fuel", "SharePercent": 71.3}, {"StateAbbr": "WA", "State": "Western Australia", "Category": "Renewable", "SharePercent": 19.5}, {"StateAbbr": "WA", "State": "Western Australia", "Category": "Fossil fuel", "SharePercent": 80.6}, {"StateAbbr": "SA", "State": "South Australia", "Category": "Renewable", "SharePercent": 74.3}, {"StateAbbr": "SA", "State": "South Australia", "Category": "Fossil fuel", "SharePercent": 25.8}, {"StateAbbr": "TAS", "State": "Tasmania", "Category": "Renewable", "SharePercent": 94.7}, {"StateAbbr": "TAS", "State": "Tasmania", "Category": "Fossil fuel", "SharePercent": 5.3}, {"StateAbbr": "NT", "State": "Northern Territory", "Category": "Renewable", "SharePercent": 7.5}, {"StateAbbr": "NT", "State": "Northern Territory", "Category": "Fossil fuel", "SharePercent": 92.5}];
const DATA_NATIONAL_GENERATION_2024 = [{"Fuel": "Coal", "SharePercent": 45.0, "GenerationGWh": 127764}, {"Fuel": "Natural gas", "SharePercent": 17.2, "GenerationGWh": 48834}, {"Fuel": "Oil", "SharePercent": 1.7, "GenerationGWh": 4827}, {"Fuel": "Hydro", "SharePercent": 5.0, "GenerationGWh": 14196}, {"Fuel": "Solar", "SharePercent": 18.0, "GenerationGWh": 51106}, {"Fuel": "Wind", "SharePercent": 12.0, "GenerationGWh": 34070}, {"Fuel": "Other renewables", "SharePercent": 1.1, "GenerationGWh": 3123}];
const DATA_NATIONAL_BROAD_MIX_2024 = [{"Category": "Fossil fuel", "GenerationGWh": 181518, "SharePercent": 64}, {"Category": "Renewable", "GenerationGWh": 102403, "SharePercent": 36}];
const DATA_NATIONAL_GENERATION_TREND = [{"Year": 2020, "TotalGenerationGWh": 265000, "RenewableSharePercent": 24, "FossilSharePercent": 76, "CoalSharePercent": 54, "RenewableGWh": 63600, "FossilGWh": 201400}, {"Year": 2021, "TotalGenerationGWh": 268000, "RenewableSharePercent": 29, "FossilSharePercent": 71, "CoalSharePercent": 51, "RenewableGWh": 77720, "FossilGWh": 190280}, {"Year": 2022, "TotalGenerationGWh": 273265, "RenewableSharePercent": 32, "FossilSharePercent": 68, "CoalSharePercent": 47, "RenewableGWh": 88208, "FossilGWh": 185057}, {"Year": 2023, "TotalGenerationGWh": 273105, "RenewableSharePercent": 35, "FossilSharePercent": 65, "CoalSharePercent": 46, "RenewableGWh": 95963, "FossilGWh": 177142}, {"Year": 2024, "TotalGenerationGWh": 283920, "RenewableSharePercent": 36, "FossilSharePercent": 64, "CoalSharePercent": 45, "RenewableGWh": 102403, "FossilGWh": 181518}];
const DATA_QUARTERLY_NEM_PRICE_2024 = [{"Quarter": "Q1 2024", "AveragePriceAUD_MWh": 76, "Note": "NEM average spot price public QED summary"}, {"Quarter": "Q2 2024", "AveragePriceAUD_MWh": 133, "Note": "NEM average spot price public QED summary"}, {"Quarter": "Q3 2024", "AveragePriceAUD_MWh": 119, "Note": "NEM average spot price public QED summary"}, {"Quarter": "Q4 2024", "AveragePriceAUD_MWh": 88, "Note": "NEM average spot price public QED summary"}];
const DATA_Q4_REGION_PRICES_2024 = [{"Region": "NSW1", "State": "New South Wales", "Q4AveragePriceAUD_MWh": 143, "RenewableShare": 36.8}, {"Region": "QLD1", "State": "Queensland", "Q4AveragePriceAUD_MWh": 127, "RenewableShare": 28.6}, {"Region": "VIC1", "State": "Victoria", "Q4AveragePriceAUD_MWh": 45, "RenewableShare": 40.5}, {"Region": "SA1", "State": "South Australia", "Q4AveragePriceAUD_MWh": 52, "RenewableShare": 74.3}];
const DATA_Q4_DEMAND_SUMMARY = [{"Year": 2023, "AverageDemandMW": 19745, "MaxDemandMW": 31500, "RenewableSharePercent": 43, "AveragePriceAUD_MWh": 48}, {"Year": 2024, "AverageDemandMW": 23737, "MaxDemandMW": 33716, "RenewableSharePercent": 46, "AveragePriceAUD_MWh": 88}];
const DATA_STATE_TILE_MAP = [{"StateAbbr": "WA", "State": "Western Australia", "TileX": 1, "TileY": 1, "RenewableShare": 19.5}, {"StateAbbr": "NT", "State": "Northern Territory", "TileX": 2, "TileY": 1, "RenewableShare": 7.5}, {"StateAbbr": "QLD", "State": "Queensland", "TileX": 3, "TileY": 1, "RenewableShare": 28.6}, {"StateAbbr": "SA", "State": "South Australia", "TileX": 2, "TileY": 2, "RenewableShare": 74.3}, {"StateAbbr": "NSW", "State": "New South Wales", "TileX": 3, "TileY": 2, "RenewableShare": 36.8}, {"StateAbbr": "VIC", "State": "Victoria", "TileX": 3, "TileY": 3, "RenewableShare": 40.5}, {"StateAbbr": "TAS", "State": "Tasmania", "TileX": 3, "TileY": 4, "RenewableShare": 94.7}];
const DATA_GEO_FEATURES = [{"type": "Feature", "properties": {"STATE_ABBR": "WA", "STATE_NAME": "Western Australia", "RenewableShare": 19.5, "FossilShare": 80.6, "State": "Western Australia", "DominantFuel": "Natural gas", "TransitionStatus": "Fossil-heavy", "RenewableDisplay": 19.5, "HasData": true}, "geometry": {"type": "Polygon", "coordinates": [[[129.0, -14.6], [129.0, -26.0], [129.0, -31.8], [126.0, -32.6], [124.0, -34.0], [120.0, -35.1], [116.0, -35.0], [114.0, -33.8], [115.0, -30.5], [113.5, -27.2], [113.2, -24.0], [114.3, -21.0], [118.0, -17.2], [122.0, -13.6], [126.5, -13.8], [129.0, -14.6]]]}}, {"type": "Feature", "properties": {"STATE_ABBR": "NT", "STATE_NAME": "Northern Territory", "RenewableShare": 7.5, "FossilShare": 92.5, "State": "Northern Territory", "DominantFuel": "Natural gas", "TransitionStatus": "Fossil-heavy", "RenewableDisplay": 7.5, "HasData": true}, "geometry": {"type": "Polygon", "coordinates": [[[129.0, -14.6], [129.0, -26.0], [138.0, -26.0], [138.0, -18.0], [136.5, -14.0], [133.5, -11.0], [131.0, -11.8], [129.0, -14.6]]]}}, {"type": "Feature", "properties": {"STATE_ABBR": "SA", "STATE_NAME": "South Australia", "RenewableShare": 74.3, "FossilShare": 25.8, "State": "South Australia", "DominantFuel": "Other renewables", "TransitionStatus": "Renewable leader", "RenewableDisplay": 74.3, "HasData": true}, "geometry": {"type": "Polygon", "coordinates": [[[129.0, -26.0], [141.0, -26.0], [141.0, -34.0], [140.6, -36.2], [138.0, -35.6], [136.0, -34.2], [134.0, -32.5], [132.0, -32.0], [129.0, -32.0], [129.0, -26.0]]]}}, {"type": "Feature", "properties": {"STATE_ABBR": "QLD", "STATE_NAME": "Queensland", "RenewableShare": 28.6, "FossilShare": 71.3, "State": "Queensland", "DominantFuel": "Coal", "TransitionStatus": "Fossil-heavy", "RenewableDisplay": 28.6, "HasData": true}, "geometry": {"type": "Polygon", "coordinates": [[[138.0, -11.0], [142.5, -10.0], [145.0, -14.5], [146.5, -18.5], [149.0, -22.0], [152.0, -25.0], [153.6, -28.2], [153.2, -29.2], [141.0, -29.0], [141.0, -26.0], [138.0, -26.0], [138.0, -11.0]]]}}, {"type": "Feature", "properties": {"STATE_ABBR": "NSW", "STATE_NAME": "New South Wales", "RenewableShare": 36.8, "FossilShare": 63.2, "State": "New South Wales", "DominantFuel": "Coal", "TransitionStatus": "Mixed transition", "RenewableDisplay": 36.8, "HasData": true}, "geometry": {"type": "Polygon", "coordinates": [[[141.0, -29.0], [153.2, -29.2], [153.5, -31.5], [152.0, -34.0], [150.0, -36.2], [147.0, -37.4], [144.0, -36.8], [141.0, -36.0], [141.0, -29.0]]]}}, {"type": "Feature", "properties": {"STATE_ABBR": "VIC", "STATE_NAME": "Victoria", "RenewableShare": 40.5, "FossilShare": 59.5, "State": "Victoria", "DominantFuel": "Coal", "TransitionStatus": "Mixed transition", "RenewableDisplay": 40.5, "HasData": true}, "geometry": {"type": "Polygon", "coordinates": [[[141.0, -36.0], [144.0, -36.8], [147.0, -37.4], [150.0, -37.8], [149.2, -39.0], [146.8, -38.6], [144.6, -39.1], [142.0, -38.4], [141.0, -37.2], [141.0, -36.0]]]}}, {"type": "Feature", "properties": {"STATE_ABBR": "TAS", "STATE_NAME": "Tasmania", "RenewableShare": 94.7, "FossilShare": 5.3, "State": "Tasmania", "DominantFuel": "Hydro", "TransitionStatus": "Renewable leader", "RenewableDisplay": 94.7, "HasData": true}, "geometry": {"type": "Polygon", "coordinates": [[[144.5, -40.8], [146.0, -40.5], [148.2, -41.0], [148.5, -42.6], [147.4, -43.7], [145.8, -43.9], [144.5, -43.1], [144.0, -41.8], [144.5, -40.8]]]}}, {"type": "Feature", "properties": {"STATE_ABBR": "ACT", "STATE_NAME": "Australian Capital Territory", "RenewableShare": null, "FossilShare": null, "State": "Australian Capital Territory", "DominantFuel": "No state generation data", "TransitionStatus": "Shown for location only", "RenewableDisplay": 0, "HasData": false}, "geometry": {"type": "Polygon", "coordinates": [[[148.8, -35.9], [149.5, -35.9], [149.5, -35.1], [148.8, -35.1], [148.8, -35.9]]]}}];
const DATA_AUSTRALIA_OUTLINE = [{"type": "Feature", "id": "AUS", "properties": {"name": "Australia"}, "geometry": {"type": "MultiPolygon", "coordinates": [[[[145.397978, -40.792549], [146.364121, -41.137695], [146.908584, -41.000546], [147.689259, -40.808258], [148.289068, -40.875438], [148.359865, -42.062445], [148.017301, -42.407024], [147.914052, -43.211522], [147.564564, -42.937689], [146.870343, -43.634597], [146.663327, -43.580854], [146.048378, -43.549745], [145.43193, -42.693776], [145.29509, -42.03361], [144.718071, -41.162552], [144.743755, -40.703975], [145.397978, -40.792549]]], [[[143.561811, -13.763656], [143.922099, -14.548311], [144.563714, -14.171176], [144.894908, -14.594458], [145.374724, -14.984976], [145.271991, -15.428205], [145.48526, -16.285672], [145.637033, -16.784918], [145.888904, -16.906926], [146.160309, -17.761655], [146.063674, -18.280073], [146.387478, -18.958274], [147.471082, -19.480723], [148.177602, -19.955939], [148.848414, -20.39121], [148.717465, -20.633469], [149.28942, -21.260511], [149.678337, -22.342512], [150.077382, -22.122784], [150.482939, -22.556142], [150.727265, -22.402405], [150.899554, -23.462237], [151.609175, -24.076256], [152.07354, -24.457887], [152.855197, -25.267501], [153.136162, -26.071173], [153.161949, -26.641319], [153.092909, -27.2603], [153.569469, -28.110067], [153.512108, -28.995077], [153.339095, -29.458202], [153.069241, -30.35024], [153.089602, -30.923642], [152.891578, -31.640446], [152.450002, -32.550003], [151.709117, -33.041342], [151.343972, -33.816023], [151.010555, -34.31036], [150.714139, -35.17346], [150.32822, -35.671879], [150.075212, -36.420206], [149.946124, -37.109052], [149.997284, -37.425261], [149.423882, -37.772681], [148.304622, -37.809061], [147.381733, -38.219217], [146.922123, -38.606532], [146.317922, -39.035757], [145.489652, -38.593768], [144.876976, -38.417448], [145.032212, -37.896188], [144.485682, -38.085324], [143.609974, -38.809465], [142.745427, -38.538268], [142.17833, -38.380034], [141.606582, -38.308514], [140.638579, -38.019333], [139.992158, -37.402936], [139.806588, -36.643603], [139.574148, -36.138362], [139.082808, -35.732754], [138.120748, -35.612296], [138.449462, -35.127261], [138.207564, -34.384723], [137.71917, -35.076825], [136.829406, -35.260535], [137.352371, -34.707339], [137.503886, -34.130268], [137.890116, -33.640479], [137.810328, -32.900007], [136.996837, -33.752771], [136.372069, -34.094766], [135.989043, -34.890118], [135.208213, -34.47867], [135.239218, -33.947953], [134.613417, -33.222778], [134.085904, -32.848072], [134.273903, -32.617234], [132.990777, -32.011224], [132.288081, -31.982647], [131.326331, -31.495803], [129.535794, -31.590423], [128.240938, -31.948489], [127.102867, -32.282267], [126.148714, -32.215966], [125.088623, -32.728751], [124.221648, -32.959487], [124.028947, -33.483847], [123.659667, -33.890179], [122.811036, -33.914467], [122.183064, -34.003402], [121.299191, -33.821036], [120.580268, -33.930177], [119.893695, -33.976065], [119.298899, -34.509366], [119.007341, -34.464149], [118.505718, -34.746819], [118.024972, -35.064733], [117.295507, -35.025459], [116.625109, -35.025097], [115.564347, -34.386428], [115.026809, -34.196517], [115.048616, -33.623425], [115.545123, -33.487258], [115.714674, -33.259572], [115.679379, -32.900369], [115.801645, -32.205062], [115.689611, -31.612437], [115.160909, -30.601594], [114.997043, -30.030725], [115.040038, -29.461095], [114.641974, -28.810231], [114.616498, -28.516399], [114.173579, -28.118077], [114.048884, -27.334765], [113.477498, -26.543134], [113.338953, -26.116545], [113.778358, -26.549025], [113.440962, -25.621278], [113.936901, -25.911235], [114.232852, -26.298446], [114.216161, -25.786281], [113.721255, -24.998939], [113.625344, -24.683971], [113.393523, -24.384764], [113.502044, -23.80635], [113.706993, -23.560215], [113.843418, -23.059987], [113.736552, -22.475475], [114.149756, -21.755881], [114.225307, -22.517488], [114.647762, -21.82952], [115.460167, -21.495173], [115.947373, -21.068688], [116.711615, -20.701682], [117.166316, -20.623599], [117.441545, -20.746899], [118.229559, -20.374208], [118.836085, -20.263311], [118.987807, -20.044203], [119.252494, -19.952942], [119.805225, -19.976506], [120.85622, -19.683708], [121.399856, -19.239756], [121.655138, -18.705318], [122.241665, -18.197649], [122.286624, -17.798603], [122.312772, -17.254967], [123.012574, -16.4052], [123.433789, -17.268558], [123.859345, -17.069035], [123.503242, -16.596506], [123.817073, -16.111316], [124.258287, -16.327944], [124.379726, -15.56706], [124.926153, -15.0751], [125.167275, -14.680396], [125.670087, -14.51007], [125.685796, -14.230656], [126.125149, -14.347341], [126.142823, -14.095987], [126.582589, -13.952791], [127.065867, -13.817968], [127.804633, -14.276906], [128.35969, -14.86917], [128.985543, -14.875991], [129.621473, -14.969784], [129.4096, -14.42067], [129.888641, -13.618703], [130.339466, -13.357376], [130.183506, -13.10752], [130.617795, -12.536392], [131.223495, -12.183649], [131.735091, -12.302453], [132.575298, -12.114041], [132.557212, -11.603012], [131.824698, -11.273782], [132.357224, -11.128519], [133.019561, -11.376411], [133.550846, -11.786515], [134.393068, -12.042365], [134.678632, -11.941183], [135.298491, -12.248606], [135.882693, -11.962267], [136.258381, -12.049342], [136.492475, -11.857209], [136.95162, -12.351959], [136.685125, -12.887223], [136.305407, -13.29123], [135.961758, -13.324509], [136.077617, -13.724278], [135.783836, -14.223989], [135.428664, -14.715432], [135.500184, -14.997741], [136.295175, -15.550265], [137.06536, -15.870762], [137.580471, -16.215082], [138.303217, -16.807604], [138.585164, -16.806622], [139.108543, -17.062679], [139.260575, -17.371601], [140.215245, -17.710805], [140.875463, -17.369069], [141.07111, -16.832047], [141.274095, -16.38887], [141.398222, -15.840532], [141.702183, -15.044921], [141.56338, -14.561333], [141.63552, -14.270395], [141.519869, -13.698078], [141.65092, -12.944688], [141.842691, -12.741548], [141.68699, -12.407614], [141.928629, -11.877466], [142.118488, -11.328042], [142.143706, -11.042737], [142.51526, -10.668186], [142.79731, -11.157355], [142.866763, -11.784707], [143.115947, -11.90563], [143.158632, -12.325656], [143.522124, -12.834358], [143.597158, -13.400422], [143.561811, -13.763656]]]]}}];
const DATA_MAP_LABELS = [{"StateAbbr": "WA", "State": "Western Australia", "lon": 121.0, "lat": -25.0, "RenewableShare": 19.5}, {"StateAbbr": "NT", "State": "Northern Territory", "lon": 133.5, "lat": -19.0, "RenewableShare": 7.5}, {"StateAbbr": "SA", "State": "South Australia", "lon": 135.2, "lat": -30.4, "RenewableShare": 74.3}, {"StateAbbr": "QLD", "State": "Queensland", "lon": 146.0, "lat": -21.5, "RenewableShare": 28.6}, {"StateAbbr": "NSW", "State": "New South Wales", "lon": 147.5, "lat": -33.0, "RenewableShare": 36.8}, {"StateAbbr": "VIC", "State": "Victoria", "lon": 145.5, "lat": -38.1, "RenewableShare": 40.5}, {"StateAbbr": "TAS", "State": "Tasmania", "lon": 146.3, "lat": -42.4, "RenewableShare": 94.7}, {"StateAbbr": "ACT", "State": "Australian Capital Territory", "lon": 149.13, "lat": -35.3, "RenewableShare": null}];

const baseConfig = {
  background: "transparent",
  config: {
    view: {stroke: null},
    axis: {labelFont: "Arial", titleFont: "Arial", gridColor: "#e8edf4", labelColor: "#334155", titleColor: "#334155"},
    legend: {labelFont: "Arial", titleFont: "Arial", orient: "bottom"},
    title: {font: "Arial", fontSize: 16, anchor: "start", color: "#162033"}
  }
};

function embed(id, spec) {
  const target = document.querySelector(id);
  if (!target) return;
  vegaEmbed(id, {...baseConfig, ...spec}, {actions: false})
    .catch(error => {
      console.error(`Vega-Lite error in ${id}:`, error);
      target.innerHTML = `<p style="color:#b00020;font-weight:700">This visualisation could not load. Error: ${error.message || error}</p>`;
    });
}

embed("#geoMapRenewable", {
  $schema: "https://vega.github.io/schema/vega-lite/v5.json",
  title: "Map: renewable electricity share by Australian state/territory, 2024 (%)",
  width: W,
  height: 450,
  projection: {type: "mercator", center: [134, -27], scale: 520},
  layer: [
    {
      data: {values: DATA_GEO_FEATURES},
      mark: {type: "geoshape", stroke: "#ffffff", strokeWidth: 1.6},
      encoding: {
        color: {
          field: "properties.RenewableDisplay", type: "quantitative", title: "Renewable %",
          scale: {scheme: "yellowgreenblue", domain: [0, 100]},
          legend: {title: "Renewable %"}
        },
        opacity: {condition: {test: "datum.properties.HasData", value: 0.95}, value: 0.18},
        tooltip: [
          {field: "properties.State", type: "nominal", title: "State/territory"},
          {field: "properties.RenewableShare", type: "quantitative", title: "Renewable share (%)", format: ".1f"},
          {field: "properties.FossilShare", type: "quantitative", title: "Fossil share (%)", format: ".1f"},
          {field: "properties.DominantFuel", type: "nominal", title: "Dominant fuel"},
          {field: "properties.TransitionStatus", type: "nominal", title: "Status"}
        ]
      }
    },
    {
      data: {values: DATA_AUSTRALIA_OUTLINE},
      mark: {type: "geoshape", fill: "transparent", stroke: "#0f172a", strokeWidth: 1.4}
    },
    {
      data: {values: DATA_MAP_LABELS},
      mark: {type: "text", fontWeight: "bold", fontSize: 12, color: "#0f172a", stroke: "white", strokeWidth: 3, paintOrder: "stroke"},
      encoding: {
        longitude: {field: "lon", type: "quantitative"},
        latitude: {field: "lat", type: "quantitative"},
        text: {field: "StateAbbr", type: "nominal"},
        tooltip: [
          {field: "State", type: "nominal"},
          {field: "RenewableShare", type: "quantitative", title: "Renewable %", format: ".1f"}
        ]
      }
    }
  ]
});
embed("#tileMapRenewable", {
  title: "Tile map: easier state comparison",
  width: W,
  height: 390,
  data: {values: DATA_STATE_TILE_MAP},
  layer: [
    {
      mark: {type: "rect", stroke: "white", strokeWidth: 3},
      encoding: {
        x: {field: "TileX", type: "ordinal", axis: null},
        y: {field: "TileY", type: "ordinal", axis: null, sort: "ascending"},
        color: {field: "RenewableShare", type: "quantitative", title: "Renewable %", scale: {scheme: "yellowgreenblue", domain: [0, 100]}},
        tooltip: [{field: "State"}, {field: "RenewableShare", title: "Renewable %"}]
      }
    },
    {
      mark: {type: "text", fontWeight: "bold", fontSize: 18, color: "#111827"},
      encoding: {x: {field: "TileX", type: "ordinal"}, y: {field: "TileY", type: "ordinal"}, text: {field: "StateAbbr"}}
    },
    {
      mark: {type: "text", dy: 24, fontSize: 13, color: "#111827"},
      encoding: {x: {field: "TileX", type: "ordinal"}, y: {field: "TileY", type: "ordinal"}, text: {field: "RenewableShare", type: "quantitative", format: ".1f"}}
    }
  ]
});

embed("#renewableRank", {
  title: "Renewable share ranking by state/territory",
  width: W,
  height: 340,
  data: {values: DATA_STATE_SUMMARY_2024},
  layer: [
    {mark: {type: "bar", cornerRadiusEnd: 5}, encoding: {
      y: {field: "State", type: "nominal", sort: "-x", title: null},
      x: {field: "RenewableShare", type: "quantitative", title: "Renewable share (%)", scale: {domain: [0, 100]}},
      color: {field: "RenewableShare", type: "quantitative", scale: {scheme: "yellowgreenblue", domain: [0, 100]}, legend: null},
      tooltip: [{field: "State"}, {field: "RenewableShare", title: "Renewable %"}, {field: "DominantFuel"}]
    }},
    {mark: {type: "rule", color: "#c0392b", strokeDash: [5,5]}, encoding: {x: {datum: 36}}},
    {mark: {type: "text", align: "left", dx: 6, dy: -120, color: "#c0392b", fontSize: 12}, encoding: {x: {datum: 36}, text: {value: "National renewable share: 36%"}}}
  ]
});

embed("#stackedFuel", {
  title: "Electricity generation fuel mix by state/territory, 2024",
  width: W,
  height: 430,
  data: {values: DATA_FUEL_MIX_PERCENT_2024},
  transform: [{filter: "datum.StateAbbr != 'AUS'"}],
  mark: "bar",
  encoding: {
    x: {field: "State", type: "nominal", title: null, axis: {labelAngle: -25}},
    y: {field: "SharePercent", type: "quantitative", title: "Share of generation (%)", stack: "zero"},
    color: {field: "Fuel", type: "nominal", title: "Fuel type"},
    order: {field: "Fuel", type: "nominal"},
    tooltip: [{field: "State"}, {field: "Fuel"}, {field: "SharePercent", title: "Share (%)"}]
  }
});

embed("#fuelHeatmap", {
  title: "Fuel mix heatmap",
  width: W,
  height: 380,
  data: {values: DATA_FUEL_MIX_PERCENT_2024},
  transform: [{filter: "datum.StateAbbr != 'AUS'"}],
  mark: {type: "rect", stroke: "white"},
  encoding: {
    x: {field: "Fuel", type: "nominal", title: null, axis: {labelAngle: -25}},
    y: {field: "StateAbbr", type: "nominal", title: null},
    color: {field: "SharePercent", type: "quantitative", title: "Share %", scale: {scheme: "blues", domain: [0, 100]}},
    tooltip: [{field: "State"}, {field: "Fuel"}, {field: "SharePercent", title: "Share (%)"}]
  }
});

embed("#dominantFuel", {
  title: "Dominant fuel source in each state/territory",
  width: W,
  height: 380,
  data: {values: DATA_STATE_SUMMARY_2024},
  mark: {type: "circle", size: 780, opacity: 0.9},
  encoding: {
    y: {field: "State", type: "nominal", sort: "-x", title: null},
    x: {field: "RenewableShare", type: "quantitative", title: "Renewable share (%)", scale: {domain: [0, 100]}},
    color: {field: "DominantFuel", type: "nominal", title: "Dominant fuel"},
    tooltip: [{field: "State"}, {field: "DominantFuel"}, {field: "RenewableShare", title: "Renewable %"}, {field: "FossilShare", title: "Fossil %"}]
  }
});

embed("#renewableFossil", {
  title: "Renewable vs fossil share",
  width: W,
  height: 380,
  data: {values: DATA_RENEWABLE_VS_FOSSIL_SHARE_2024},
  mark: {type: "bar", cornerRadiusEnd: 3},
  encoding: {
    y: {field: "State", type: "nominal", title: null},
    x: {field: "SharePercent", type: "quantitative", title: "Share of generation (%)", scale: {domain: [0, 100]}},
    color: {field: "Category", type: "nominal"},
    xOffset: {field: "Category"},
    tooltip: [{field: "State"}, {field: "Category"}, {field: "SharePercent", title: "Share (%)"}]
  }
});

embed("#differenceFromNational", {
  title: "How far each state is from the national renewable share",
  width: W,
  height: 380,
  data: {values: DATA_STATE_SUMMARY_2024},
  transform: [{calculate: "datum.RenewableShare - 36", as: "Difference"}],
  mark: {type: "bar", cornerRadiusEnd: 4},
  encoding: {
    y: {field: "State", type: "nominal", sort: "-x", title: null},
    x: {field: "Difference", type: "quantitative", title: "Percentage points above/below national renewable share"},
    color: {condition: {test: "datum.Difference >= 0", value: "#138a72"}, value: "#c7522a"},
    tooltip: [{field: "State"}, {field: "RenewableShare", title: "Renewable %"}, {field: "Difference", title: "Difference from 36%"}]
  }
});

embed("#nationalDonut", {
  title: "National broad electricity mix, 2024",
  width: W,
  height: 360,
  data: {values: DATA_NATIONAL_BROAD_MIX_2024},
  mark: {type: "arc", innerRadius: 80, outerRadius: 140},
  encoding: {
    theta: {field: "GenerationGWh", type: "quantitative"},
    color: {field: "Category", type: "nominal"},
    tooltip: [{field: "Category"}, {field: "GenerationGWh", title: "GWh"}, {field: "SharePercent", title: "Share (%)"}]
  }
});

embed("#nationalFuelBar", {
  title: "National generation by fuel, 2024",
  width: W,
  height: 360,
  data: {values: DATA_NATIONAL_GENERATION_2024},
  mark: {type: "bar", cornerRadiusEnd: 4},
  encoding: {
    x: {field: "GenerationGWh", type: "quantitative", title: "Generation (GWh)"},
    y: {field: "Fuel", type: "nominal", sort: "-x", title: null},
    color: {field: "SharePercent", type: "quantitative", scale: {scheme: "tealblues"}, legend: null},
    tooltip: [{field: "Fuel"}, {field: "GenerationGWh", title: "GWh"}, {field: "SharePercent", title: "Share (%)"}]
  }
});

embed("#generationTrend", {
  title: "Total electricity generation and renewable generation",
  width: W,
  height: 360,
  data: {values: DATA_NATIONAL_GENERATION_TREND},
  transform: [{fold: ["TotalGenerationGWh", "RenewableGWh"], as: ["Measure", "GenerationGWh"]}],
  mark: {type: "line", point: true, strokeWidth: 3},
  encoding: {
    x: {field: "Year", type: "ordinal", title: null},
    y: {field: "GenerationGWh", type: "quantitative", title: "Generation (GWh)", scale: {zero: false}},
    color: {field: "Measure", type: "nominal", title: null},
    tooltip: [{field: "Year"}, {field: "Measure"}, {field: "GenerationGWh", title: "GWh"}]
  }
});

embed("#shareTrend", {
  title: "Coal share down, renewable share up",
  width: W,
  height: 360,
  data: {values: DATA_NATIONAL_GENERATION_TREND},
  transform: [{fold: ["CoalSharePercent", "RenewableSharePercent"], as: ["Measure", "SharePercent"]}],
  mark: {type: "line", point: true, strokeWidth: 3},
  encoding: {
    x: {field: "Year", type: "ordinal", title: null},
    y: {field: "SharePercent", type: "quantitative", title: "Share of generation (%)", scale: {domain: [20, 60]}},
    color: {field: "Measure", type: "nominal", title: null},
    tooltip: [{field: "Year"}, {field: "Measure"}, {field: "SharePercent", title: "Share (%)"}]
  }
});

embed("#priceTrend", {
  title: "NEM average wholesale spot price by quarter, 2024",
  width: W,
  height: 360,
  data: {values: DATA_QUARTERLY_NEM_PRICE_2024},
  mark: {type: "line", point: true, strokeWidth: 3},
  encoding: {
    x: {field: "Quarter", type: "ordinal", title: null},
    y: {field: "AveragePriceAUD_MWh", type: "quantitative", title: "Average price ($/MWh)", scale: {zero: false}},
    tooltip: [{field: "Quarter"}, {field: "AveragePriceAUD_MWh", title: "$ / MWh"}, {field: "Note"}]
  }
});

embed("#q4Demand", {
  title: "Q4 NEM demand and renewable share: 2023 vs 2024",
  width: W,
  height: 360,
  data: {values: DATA_Q4_DEMAND_SUMMARY},
  transform: [{fold: ["AverageDemandMW", "MaxDemandMW"], as: ["DemandType", "DemandMW"]}],
  mark: {type: "bar", cornerRadiusEnd: 4},
  encoding: {
    x: {field: "Year", type: "ordinal", title: null},
    y: {field: "DemandMW", type: "quantitative", title: "Demand (MW)"},
    color: {field: "DemandType", type: "nominal", title: null},
    xOffset: {field: "DemandType"},
    tooltip: [{field: "Year"}, {field: "DemandType"}, {field: "DemandMW", title: "MW"}]
  }
});

embed("#regionPriceBar", {
  title: "Q4 2024 regional wholesale price examples",
  width: W,
  height: 340,
  data: {values: DATA_Q4_REGION_PRICES_2024},
  mark: {type: "bar", cornerRadiusEnd: 5},
  encoding: {
    x: {field: "Q4AveragePriceAUD_MWh", type: "quantitative", title: "Q4 average price ($/MWh)"},
    y: {field: "State", type: "nominal", sort: "-x", title: null},
    color: {field: "Q4AveragePriceAUD_MWh", type: "quantitative", scale: {scheme: "orangered"}, legend: null},
    tooltip: [{field: "Region"}, {field: "State"}, {field: "Q4AveragePriceAUD_MWh", title: "$ / MWh"}]
  }
});

embed("#priceScatter", {
  title: "Q4 price vs renewable share: selected NEM regions",
  width: W,
  height: 340,
  data: {values: DATA_Q4_REGION_PRICES_2024},
  mark: {type: "circle", size: 260, opacity: 0.85},
  encoding: {
    x: {field: "RenewableShare", type: "quantitative", title: "Renewable share (%)", scale: {domain: [20, 80]}},
    y: {field: "Q4AveragePriceAUD_MWh", type: "quantitative", title: "Q4 average price ($/MWh)"},
    color: {field: "State", type: "nominal", legend: null},
    tooltip: [{field: "Region"}, {field: "State"}, {field: "RenewableShare", title: "Renewable %"}, {field: "Q4AveragePriceAUD_MWh", title: "$ / MWh"}]
  }
});
