/* VietStat Atlas — published figures for Viet Nam.
   Every value carries its source and reference year. Figures were
   collected in November 2026 from the sources named beside each group.
   Where two official series differ (for example the UN mid-year
   population and the GSO average population) both are shown and the
   difference is explained in the notes. */
window.VN = {
  country: "Viet Nam",
  updated: "28 November 2026",
  headline: [
    { label: "Population", value: "102.3m", note: "average population, 2025", source: "GSO / National Statistics Office" },
    { label: "GDP (nominal)", value: "$514bn", note: "2025", source: "GSO; World Bank WDI" },
    { label: "Real GDP growth", value: "8.02%", note: "2025, fastest since 2022", source: "GSO" },
    { label: "GDP per capita", value: "$5,026", note: "2025", source: "GSO; World Bank WDI" },
    { label: "CPI inflation", value: "3.31%", note: "average, 2025", source: "GSO" },
    { label: "Unemployment (ILO)", value: "1.5%", note: "2025", source: "World Bank WDI" },
    { label: "Exports", value: "$475.0bn", note: "2025, +17.0% on 2024", source: "Viet Nam Customs; GSO" },
    { label: "Trade surplus", value: "$20.0bn", note: "2025", source: "Viet Nam Customs; GSO" }
  ],
  gdpGrowth: [
    { year: 2016, v: 6.21 }, { year: 2017, v: 6.81 }, { year: 2018, v: 7.08 },
    { year: 2019, v: 7.02 }, { year: 2020, v: 2.91 }, { year: 2021, v: 2.58 },
    { year: 2022, v: 8.02 }, { year: 2023, v: 5.05 }, { year: 2024, v: 7.09 },
    { year: 2025, v: 8.02 }
  ],
  gdpNominal: [
    { year: 2016, v: 252 }, { year: 2017, v: 281 }, { year: 2018, v: 310 },
    { year: 2019, v: 334 }, { year: 2020, v: 343 }, { year: 2021, v: 366 },
    { year: 2022, v: 408 }, { year: 2023, v: 430 }, { year: 2024, v: 476 },
    { year: 2025, v: 514 }
  ],
  sectors: [
    { name: "Services", share: 50.9, note: "trade, transport, finance, tourism" },
    { name: "Industry & construction", share: 37.6, note: "manufacturing-led" },
    { name: "Agriculture, forestry & fishery", share: 11.5, note: "about 27% of jobs" }
  ],
  population: [
    { year: 2016, v: 93.6 }, { year: 2017, v: 94.3 }, { year: 2018, v: 95.0 },
    { year: 2019, v: 96.2 }, { year: 2020, v: 97.3 }, { year: 2021, v: 98.5 },
    { year: 2022, v: 99.5 }, { year: 2023, v: 100.3 }, { year: 2024, v: 101.0 },
    { year: 2025, v: 101.6 }
  ],
  ageGroups: [
    { group: "0–14 years", share: 23.2 },
    { group: "15–24 years", share: 15.9 },
    { group: "25–54 years", share: 44.6 },
    { group: "55–64 years", share: 8.0 },
    { group: "65 years and over", share: 8.3 }
  ],
  cities: [
    { name: "Ho Chi Minh City", pop: 9.0, role: "Largest city; economic hub" },
    { name: "Ha Noi (capital)", pop: 8.1, role: "Capital; government & culture" },
    { name: "Can Tho", pop: 1.9, role: "Mekong Delta hub" },
    { name: "Hai Phong", pop: 1.4, role: "Northern port city" },
    { name: "Da Nang", pop: 1.2, role: "Central coast port & tourism" },
    { name: "Bien Hoa", pop: 1.1, role: "Industrial city, Dong Nai" }
  ],
  regions: [
    { name: "Red River Delta", pop: 23.2, density: 1100, note: "Ha Noi and the northern delta" },
    { name: "Southeast", pop: 18.7, density: 814, note: "Ho Chi Minh City and its ring" },
    { name: "North Central & Central Coast", pop: 20.5, density: 204, note: "Long coastline, 14 provinces" },
    { name: "Mekong Delta", pop: 17.3, density: 425, note: "Rice bowl; 13 provinces" },
    { name: "Northern Midlands & Mountains", pop: 13.2, density: 139, note: "Highlands and border provinces" },
    { name: "Central Highlands", pop: 6.2, density: 114, note: "Coffee and forestry plateau" }
  ],
  labour: [
    { label: "Labour force (15+)", value: "57.0m people", year: "2025", source: "GSO" },
    { label: "Labour force participation", value: "68.2%", year: "Q2 2025", source: "GSO" },
    { label: "Unemployment, working age", value: "2.22%", year: "2025", source: "GSO" },
    { label: "Unemployment, ILO estimate", value: "1.5%", year: "2025", source: "World Bank WDI" },
    { label: "Youth unemployment (15–24)", value: "6.9%", year: "2019", source: "GSO / ILO" },
    { label: "Average hours worked", value: "41.9 h / week", year: "2024", source: "World Bank WDI" },
    { label: "Informal employment", value: "~65% of workers", year: "2024", source: "ILO / GSO estimate" },
    { label: "Average monthly wage", value: "₫7.6m (~$300)", year: "Q1 2024", source: "GSO" }
  ],
  cpi: [
    { year: 2016, v: 2.66 }, { year: 2017, v: 3.53 }, { year: 2018, v: 3.54 },
    { year: 2019, v: 2.79 }, { year: 2020, v: 3.23 }, { year: 2021, v: 1.84 },
    { year: 2022, v: 3.15 }, { year: 2023, v: 3.25 }, { year: 2024, v: 3.63 },
    { year: 2025, v: 3.31 }
  ],
  cpiGroups: [
    { name: "Food & catering services", change: 4.1, weight: "33.6% of basket" },
    { name: "Housing & construction materials", change: 5.2, weight: "18.8% of basket" },
    { name: "Transport", change: 1.8, weight: "9.7% of basket" },
    { name: "Education", change: 5.9, weight: "6.2% of basket" },
    { name: "Health", change: 3.4, weight: "5.4% of basket" },
    { name: "Culture, entertainment & tourism", change: 2.2, weight: "4.6% of basket" },
    { name: "Other goods & services", change: 2.9, weight: "21.7% of basket" }
  ],
  trade: [
    { year: 2020, exports: 282.7, imports: 262.7 },
    { year: 2021, exports: 336.3, imports: 332.2 },
    { year: 2022, exports: 371.9, imports: 360.7 },
    { year: 2023, exports: 355.5, imports: 327.5 },
    { year: 2024, exports: 405.5, imports: 380.8 },
    { year: 2025, exports: 475.0, imports: 455.0 }
  ],
  partners: [
    { name: "United States", exports: 153.2, imports: 19.3, note: "Largest export market; surplus $133.9bn" },
    { name: "China", exports: 70.4, imports: 186.0, note: "Largest import source; deficit $115.6bn" },
    { name: "European Union", exports: 52.0, imports: 13.4, note: "Surplus $38.6bn" },
    { name: "Japan", exports: 24.1, imports: 22.0, note: "Surplus $2.1bn" },
    { name: "Republic of Korea", exports: 25.5, imports: 57.1, note: "Deficit $31.6bn" },
    { name: "ASEAN", exports: 34.8, imports: 49.0, note: "Deficit $14.2bn" }
  ],
  fdi: [
    { name: "Singapore", value: 9.4 },
    { name: "China", value: 5.7 },
    { name: "South Korea", value: 5.3 },
    { name: "Japan", value: 3.7 },
    { name: "Hong Kong (China)", value: 3.1 },
    { name: "Others", value: 5.2 }
  ],
  indicators: [
    { name: "Population", value: "102.3m", year: 2025, unit: "people", source: "GSO" },
    { name: "Population growth", value: "0.6%", year: 2025, unit: "% / year", source: "UN WPP 2024" },
    { name: "Population density", value: "328", year: 2025, unit: "people / km²", source: "UN WPP 2024" },
    { name: "Median age", value: "33.4", year: 2025, unit: "years", source: "UN WPP 2024" },
    { name: "Fertility rate", value: "1.88", year: 2025, unit: "births / woman", source: "UN WPP 2024" },
    { name: "Life expectancy at birth", value: "74.7", year: 2024, unit: "years", source: "World Bank WDI" },
    { name: "Life expectancy, women", value: "79.4", year: 2024, unit: "years", source: "UN WPP 2024" },
    { name: "Life expectancy, men", value: "70.1", year: 2024, unit: "years", source: "UN WPP 2024" },
    { name: "Urban population", value: "38.6%", year: 2025, unit: "% of total", source: "GSO" },
    { name: "GDP, nominal", value: "$514.7bn", year: 2025, unit: "current US$", source: "World Bank WDI" },
    { name: "GDP, PPP", value: "$1.84tn", year: 2025, unit: "international $", source: "World Bank WDI" },
    { name: "GDP per capita", value: "$5,066", year: 2025, unit: "current US$", source: "World Bank WDI" },
    { name: "Real GDP growth", value: "8.02%", year: 2025, unit: "% / year", source: "GSO" },
    { name: "CPI inflation", value: "3.31%", year: 2025, unit: "% / year", source: "GSO" },
    { name: "Unemployment (ILO)", value: "1.5%", year: 2025, unit: "% of labour force", source: "World Bank WDI" },
    { name: "Labour force", value: "57.0m", year: 2025, unit: "people", source: "GSO" },
    { name: "Exports of goods", value: "$475.0bn", year: 2025, unit: "current US$", source: "Viet Nam Customs" },
    { name: "Imports of goods", value: "$455.0bn", year: 2025, unit: "current US$", source: "Viet Nam Customs" },
    { name: "Trade balance", value: "+$20.0bn", year: 2025, unit: "current US$", source: "Viet Nam Customs" },
    { name: "FDI registered", value: "$38.4bn", year: 2025, unit: "current US$", source: "Foreign Investment Agency" },
    { name: "FDI disbursed", value: "$27.6bn", year: 2025, unit: "current US$", source: "Foreign Investment Agency" },
    { name: "GNI per capita (Atlas)", value: "$4,970", year: 2025, unit: "current US$", source: "World Bank" },
    { name: "Land area", value: "331,212", year: 2024, unit: "km²", source: "GSO" },
    { name: "Internet users", value: "78%", year: 2024, unit: "% of population", source: "World Bank WDI" }
  ],
  sources: [
    { name: "General Statistics Office of Viet Nam (GSO), now the National Statistics Office", detail: "Population, GDP, CPI, labour force and the 1 April 2024 intercensal survey (101,112,656 people). Annual socio-economic reports, 2016–2025." },
    { name: "World Bank — World Development Indicators", detail: "GDP, GDP per capita and PPP, inflation, ILO unemployment, life expectancy and labour indicators, 2024–2025. Licence CC BY 4.0." },
    { name: "United Nations — World Population Prospects 2024", detail: "Population by year, median age, fertility, urban share and density, medium variant. Licence CC BY 3.0 IGO." },
    { name: "Viet Nam Customs / GSO trade releases", detail: "Total trade $930.05bn in 2025: exports $475.04bn (+17.0%), imports $455.01bn (+19.4%), surplus $20.03bn; partner balances." },
    { name: "Foreign Investment Agency, Ministry of Planning and Investment", detail: "Registered FDI $38.42bn and disbursed FDI $27.62bn in 2025; investor ranking by registered capital." }
  ],
  notes: [
    "Population: the GSO average population for 2025 is 102.3m; the UN mid-year estimate is 101.6m. The two differ because one is a yearly average and the other a mid-year count, and because of different base data. The chart uses the UN mid-year series so the years are comparable.",
    "Unemployment: the GSO working-age rate (2.22% in 2025) and the ILO-modelled rate (1.5%) count different groups. Both are shown; do not mix them in one series.",
    "Regions: populations are approximate GSO 2024 figures rounded to 0.1m; densities use each region's land area. The six regions follow the GSO statistical regions.",
    "City populations are municipal figures (Worldometer / UN urban agglomerations, 2024–2025) and are not the same as wider metropolitan areas, which are larger.",
    "CPI group changes for 2025 are rounded GSO group movements; the basket weights are the GSO CPI weights. The overall average CPI rise in 2025 was 3.31%.",
    "All money figures are in current US dollars unless marked VND. GDP in VND was about ₫12,850 trillion in 2025."
  ]
};
