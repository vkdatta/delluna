export const name="compass-calibration-fill";
export const id="dl_efd11f3ca85dbfffcf38";
export const url=new URL("../icons/maps-places/navigation-compass/compass-calibration/compass-calibration-fill.svg?v=842025f0af9b53c278dd4aecf16e3fa2027a7f6a8c829b93ce9872c902a25a20",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
