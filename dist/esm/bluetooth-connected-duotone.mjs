export const name="bluetooth-connected-duotone";
export const id="dl_3e460abea9ef49c6afd3";
export const url=new URL("../icons/mobile/connectivity/bluetooth-connected/bluetooth-connected-duotone.svg?v=0ac162ced210e5d5c5e2330609f02e98d30d45db609045a92e979436b56a8679",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
