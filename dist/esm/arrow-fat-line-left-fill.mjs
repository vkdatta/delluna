export const name="arrow-fat-line-left-fill";
export const id="dl_eded1dd8d06c4ad492c4";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-line-left/arrow-fat-line-left-fill.svg?v=1dc54a0cc9e7dd0741e5f370b6548f568cbbfdae4f2ccd9ddf75c2ff84534d52",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
