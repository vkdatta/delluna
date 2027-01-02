export const name="private-connectivity";
export const id="dl_4668a7d06ae2cb15b01d";
export const url=new URL("../icons/mobile/connectivity/private-connectivity/private-connectivity.svg?v=7216366721a98f3cc24220c21077d0785d411c097b12d55a3527d0026f725c45",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
