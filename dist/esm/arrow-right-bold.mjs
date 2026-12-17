export const name="arrow-right-bold";
export const id="dl_692a531f1569429a9d82";
export const url=new URL("../icons/arrows/straight/arrow-right/arrow-right-bold.svg?v=aa0f883acecf63d9140ad7cd51910fa4b723671c400772a3c621c9cc16b1687b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
