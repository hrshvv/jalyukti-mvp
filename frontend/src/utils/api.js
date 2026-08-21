const API_BASE = import.meta.env.VITE_API_URL || 'https://jalyukti.yash.host/api';

export async function fetchRegionalOverview(state = 'all') {
  const res = await fetch(`${API_BASE}/regional-overview?state=${encodeURIComponent(state)}`);
  if (!res.ok) throw new Error('Failed to fetch regional overview');
  return res.json();
}

export async function fetchDistricts(params = {}) {
  const query = new URLSearchParams(params).toString();
  const res = await fetch(`${API_BASE}/districts?${query}`);
  if (!res.ok) throw new Error('Failed to fetch districts directory');
  return res.json();
}

export async function fetchDistrictDashboard(districtId) {
  const res = await fetch(`${API_BASE}/dashboard/${districtId}`);
  if (!res.ok) throw new Error(`Failed to fetch dashboard for district ${districtId}`);
  return res.json();
}

export async function fetchCropRecommendation(districtId, currentCrop = null) {
  let url = `${API_BASE}/crop-recommendation/${districtId}`;
  if (currentCrop) {
    url += `?current_crop=${encodeURIComponent(currentCrop)}`;
  }
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch crop recommendation for ${districtId}`);
  return res.json();
}

export async function fetchRechargeSites(districtId) {
  const res = await fetch(`${API_BASE}/recharge-sites/${districtId}`);
  if (!res.ok) throw new Error(`Failed to fetch recharge sites for ${districtId}`);
  return res.json();
}

export async function fetchGroundwaterForecast(districtId, horizon = 10) {
  const res = await fetch(`${API_BASE}/groundwater-forecast/${districtId}?horizon=${horizon}`);
  if (!res.ok) throw new Error(`Failed to fetch groundwater forecast for ${districtId}`);
  return res.json();
}
