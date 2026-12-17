export const name="caret-up-down-light";
export const id="dl_800bf3cc4de849978d13";
export const url=new URL("../icons/arrows/chevrons-carets/caret-up-down/caret-up-down-light.svg?v=c68e125de9bdc10d4bf2dd5c9c1a2f0885701cfeb642ccb4a3fb8d9334e338c1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
