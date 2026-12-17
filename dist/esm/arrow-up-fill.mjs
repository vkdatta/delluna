export const name="arrow-up-fill";
export const id="dl_1525ed7decd84f32a202";
export const url=new URL("../icons/arrows/straight/arrow-up/arrow-up-fill.svg?v=34268ddce0a1aed339b27cf87cb97ab8b9eece8239df016cf06f1031c3a6507e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
