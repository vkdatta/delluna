export const name="caret-up-fill";
export const id="dl_e339885099c24b7c930b";
export const url=new URL("../icons/arrows/chevrons-carets/caret-up/caret-up-fill.svg?v=a4703a6e23011c86e9d7d18234b30bba36ba04f43f37ca08bb3d04beb9e3770b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
