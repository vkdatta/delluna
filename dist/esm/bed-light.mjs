export const name="bed-light";
export const id="dl_58c0f1306b774c838e8d";
export const url=new URL("../icons/smart-home/doors-windows-furniture/bed/bed-light.svg?v=4997d241aef595bd1a8da9cfb312a19e34a6fd11253b7ad0751dea4b8a488ad5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
