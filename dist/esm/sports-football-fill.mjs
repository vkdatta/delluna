export const name="sports-football-fill";
export const id="dl_138a63e63dd71c8ef31f";
export const url=new URL("../icons/leisure/sports/sports-football/sports-football-fill.svg?v=fd7ff07020c3de10903a566624d6e30d23cf0d550837b69e4c8dc18dc1700817",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
