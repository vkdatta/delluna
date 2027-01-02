export const name="water-lux";
export const id="dl_d8a4edea02daf9ba447c";
export const url=new URL("../icons/nature/weather/water-lux/water-lux.svg?v=974090a1913e3ece02e188fba03f5f128129db98c3e7e2745ac4eecdeefd027e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
