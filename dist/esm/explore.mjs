export const name="explore";
export const id="dl_1584564dafc0bacc31ff";
export const url=new URL("../icons/maps-places/navigation-compass/explore/explore.svg?v=e900ec6824b3ad201a7ff0aec0f82cc3b0e10a1c6967d2312b99c54b9b9c6233",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
