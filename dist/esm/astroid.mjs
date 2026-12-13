export const name="astroid";
export const id="dl_dff38394a48444c6ac15";
export const url=new URL("../icons/nature/space-landscape-fire/astroid/astroid.svg?v=a6340c5d47f51958cf3688a1044251323134b6943b69d4309be27800d27d538c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
