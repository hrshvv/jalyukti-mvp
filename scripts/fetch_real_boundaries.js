const https = require('https');
const fs = require('fs');
const path = require('path');
const meta = require('../backend/data/config/districts_meta.json');

function get(url) {
  return new Promise((resolve, reject) => {
    https.get(url, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(JSON.parse(data)));
    }).on('error', reject);
  });
}

const nameToId = {
  // Punjab
  'amritsar': 'amritsar',
  'bathinda': 'bathinda',
  'faridkot': 'faridkot',
  'fatehgarh sahib': 'fatehgarh_sahib',
  'fazilka': 'fazilka',
  'hoshiarpur': 'hoshiarpur',
  'jalandhar': 'jalandhar',
  'kapurthala': 'kapurthala',
  'ludhiana': 'ludhiana',
  'mansa': 'mansa',
  'moga': 'moga',
  'muktsar': 'muktsar',
  'shahid bhagat singh nagar': 'nawanshahr',
  'patiala': 'patiala',
  'rupnagar': 'rupnagar',
  'sangrur': 'sangrur',
  'gurdaspur': 'gurdaspur',
  'tarn taran': 'tarn_taran',
  'barnala': 'barnala',
  'sahibzada ajit singh nagar': 'sas_nagar',
  'pathankot': 'pathankot',
  'firozpur': 'firozpur',
  'malerkotla': 'malerkotla',

  // Haryana
  'ambala': 'ambala',
  'bhiwani': 'bhiwani',
  'palwal': 'palwal',
  'fatehabad': 'fatehabad',
  'mewat': 'nuh',
  'hisar': 'hisar',
  'jhajjar': 'jhajjar',
  'jind': 'jind',
  'kaithal': 'kaithal',
  'karnal': 'karnal',
  'kurukshetra': 'kurukshetra',
  'mahendragarh': 'mahendragarh',
  'panchkula': 'panchkula',
  'panipat': 'panipat',
  'rewari': 'rewari',
  'rohtak': 'rohtak',
  'sirsa': 'sirsa',
  'sonipat': 'sonipat',
  'yamuna nagar': 'yamunanagar',
  'yamunanagar': 'yamunanagar',
  'faridabad': 'faridabad',
  'gurgaon': 'gurugram',
  'gurugram': 'gurugram',
  'dadri': 'charkhi_dadri',
  'charkhi dadri': 'charkhi_dadri'
};

async function buildGeoJSON() {
  console.log('Fetching official district boundary GeoJSONs...');
  const pb = await get('https://raw.githubusercontent.com/shuklaneerajdev/IndiaStateTopojsonFiles/master/Punjab.geojson');
  const hr = await get('https://raw.githubusercontent.com/shuklaneerajdev/IndiaStateTopojsonFiles/master/Haryana.geojson');
  
  const metaMap = new Map(meta.map(m => [m.id, m]));
  const features = [];
  const processedIds = new Set();

  function processFeature(f) {
    const rawName = (f.properties.Dist_Name || '').toLowerCase().trim();
    const id = nameToId[rawName];
    if (!id || !metaMap.has(id)) {
      console.warn('Unknown feature:', f.properties.Dist_Name);
      return;
    }

    const dMeta = metaMap.get(id);
    processedIds.add(id);

    if (id === 'sangrur') {
      const malerkotlaMeta = metaMap.get('malerkotla');
      const geom = f.geometry;
      if (geom.type === 'Polygon') {
        const poly = geom.coordinates[0];
        const northCoords = poly.filter(pt => pt[1] >= 30.40);
        const southCoords = poly.filter(pt => pt[1] < 30.48);
        
        if (northCoords.length > 3) {
          northCoords.push(northCoords[0]);
          features.push({
            type: 'Feature',
            id: 'malerkotla',
            properties: { ...malerkotlaMeta },
            geometry: {
              type: 'Polygon',
              coordinates: [northCoords]
            }
          });
          processedIds.add('malerkotla');
        }

        if (southCoords.length > 3) {
          southCoords.push(southCoords[0]);
          features.push({
            type: 'Feature',
            id: 'sangrur',
            properties: { ...dMeta },
            geometry: {
              type: 'Polygon',
              coordinates: [southCoords]
            }
          });
        }
        return;
      }
    }

    features.push({
      type: 'Feature',
      id: id,
      properties: { ...dMeta },
      geometry: f.geometry
    });
  }

  pb.features.forEach(f => processFeature(f));
  hr.features.forEach(f => processFeature(f));

  console.log(`Matched ${features.length} districts.`);

  const outGeoJSON = {
    type: 'FeatureCollection',
    features: features
  };

  const targetPath = path.join(__dirname, '../backend/data/processed/boundaries/punjab_haryana.geojson');
  fs.writeFileSync(targetPath, JSON.stringify(outGeoJSON, null, 2));
  console.log(`Saved accurately updated GeoJSON to ${targetPath}`);
}

buildGeoJSON();
