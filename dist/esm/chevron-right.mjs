export const name="chevron-right";
export const id="dl_70cd1c7ec4b0b46102f8";
export const url=new URL("../icons/arrows/chevrons-carets/chevron_right/chevron-right/chevron-right.svg?v=9f09cf552f5ff62608023cddefe410d4e7b1627bf9ea96bf712216fccbbbde26",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
