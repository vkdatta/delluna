export const name="selection-inverse-duotone";
export const id="dl_f8cb4bec67dc3a852b81";
export const url=new URL("../icons/ui/selection-controls/selection-inverse/selection-inverse-duotone.svg?v=6a9f4c662edb1f2553c0558f610c8dccaa180eac80ce0ad063f06f4015a5f1eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
