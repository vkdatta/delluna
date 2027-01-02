export const name="air-fill";
export const id="dl_32bee0204bd37bb2457c";
export const url=new URL("../icons/nature/weather/air/air-fill.svg?v=18868316b2c94b3fc1f80a0b9684174f8b9e69804136f3bb92b7dbc304fdf66d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
