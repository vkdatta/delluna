export const name="lan";
export const id="dl_49556db2c6c8a556e944";
export const url=new URL("../icons/mobile/connectivity/lan/lan.svg?v=10920860cb5299c393871c29edbd49bbeec97a77e1c488cdf3f530881eca40be",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
