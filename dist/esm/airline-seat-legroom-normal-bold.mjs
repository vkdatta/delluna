export const name="airline-seat-legroom-normal-bold";
export const id="dl_7f391c5e2c8b4da19898";
export const url=new URL("../icons/icons/airline-seat-legroom-normal/airline-seat-legroom-normal-bold.svg?v=f97df32a2248ea26a465903bb55790cb0cf43cbf1656019eb8c99efe1d5a472a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
