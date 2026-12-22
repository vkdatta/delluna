export const name="undo";
export const id="dl_d8491ad8a6db4d45edb9";
export const url=new URL("../icons/arrows/turns-curves/undo/undo.svg?v=220d6e1d5941fe4d7df818f6a54eb07c330e5b899c3d8920b1e1c058696ca3e4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
