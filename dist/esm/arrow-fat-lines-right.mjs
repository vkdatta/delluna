export const name="arrow-fat-lines-right";
export const id="dl_46e83a16b45d4746842c";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-lines-right/arrow-fat-lines-right.svg?v=c5aed635fcb5b257e23ed9cca4f526dc3b2218111fe21d341d13a93b6b2d8d59",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
