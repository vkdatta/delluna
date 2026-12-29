export const name="accessibility-fill";
export const id="dl_38a3f6a50abf1f41cba5";
export const url=new URL("../icons/icons/accessibility/accessibility-fill.svg?v=258b7c716fb27f52656cc00d90c3c26e63b2cb4a67b3ddae40a431550262d1e4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
