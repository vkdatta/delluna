export const name="favorite";
export const id="dl_4012f881bbd3a8f47596";
export const url=new URL("../icons/symbols/ratings-favorites/favorite/favorite.svg?v=a43e4e40564efc2a83387ce0b9b8d64e485ad8d0dd00037c723871496a5d2ef0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
