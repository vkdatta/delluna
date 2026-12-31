export const name="computer-tower-fill";
export const id="dl_7bf5815e2e954d32af1b";
export const url=new URL("../icons/devices/computers/computer-tower/computer-tower-fill.svg?v=4d7ab4d64acbc5f7117b5bac25b9221a4925d134facb455fd0908988a7444ee9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
