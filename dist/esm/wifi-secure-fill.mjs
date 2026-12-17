export const name="wifi-secure-fill";
export const id="dl_3faafef5f9c646829f4a";
export const url=new URL("../icons/wifi-icons/wifi-secure/wifi-secure-fill.svg?v=66db73d7aed2edf4f8e1237356e98daf4e399779b3b2dbb894dbc828f42b2ed9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
