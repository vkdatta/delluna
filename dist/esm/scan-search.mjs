export const name="scan-search";
export const id="dl_6509383768dc40a088ff";
export const url=new URL("../icons/devices/scanning/scan-search/scan-search.svg?v=417247348adb089885458b7e8ad5829db1783ddf2fc9e482386c7b47bd5bc8be",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
