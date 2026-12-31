export const name="check-square-fill";
export const id="dl_0ebd995df8894275b72c";
export const url=new URL("../icons/ui/selection-controls/check-square/check-square-fill.svg?v=7c4027def742afaaefabce95898e34405fe6180639c511f612a6f3f5386f0bf2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
