export const name="caret-circle-left-light";
export const id="dl_6cf4e77ae7044030b7e5";
export const url=new URL("../icons/arrows/chevrons-carets/caret-circle-left/caret-circle-left-light.svg?v=5cbf6a1b7f0cf3c2542749b7839ef2a1de8b9b5c1f38e3356754b5b49eb5cb21",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
