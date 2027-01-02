export const name="explore";
export const id="dl_1584564dafc0bacc31ff";
export const url=new URL("../icons/maps-places/navigation-compass/explore/explore.svg?v=7f5cb745394f0760594ef3ea389acf1bb9d409c9135558676f99f09383f53028",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
