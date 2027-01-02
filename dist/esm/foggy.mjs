export const name="foggy";
export const id="dl_29ad44803f852256f2c1";
export const url=new URL("../icons/nature/weather/foggy/foggy.svg?v=4e9fe0c522b452b0afbb1a7e21dc09566292c3311e421b150ea3e6217a9c8992",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
