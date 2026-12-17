export const name="night_sight_auto_off";
export const id="dl_b98cb983b8857a168fe0";
export const url=new URL("../icons/nature/weather/night_sight_auto_off/night_sight_auto_off.svg?v=3504538913c7680d389f414d6ba283d3aeefb07036bf0d14e158f5dbe7fbb81b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
