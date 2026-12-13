export const name="caret-circle-double-down-light";
export const id="dl_79a0bb0e07e04c798ab2";
export const url=new URL("../icons/arrows/chevrons-carets/caret-circle-double-down/caret-circle-double-down-light.svg?v=c09e52225e9e5990370b914c8de49838a1faede1185ead746e3d35c3854975a7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
