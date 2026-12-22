export const name="bath-soak-fill";
export const id="dl_6ad6502c3f161a1a4175";
export const url=new URL("../icons/smart-home/appliances-kitchen/bath-soak/bath-soak-fill.svg?v=670ae954e7b3b6251cf7ad092676a212f87104bba4591abc30d41dbf7c4f1b1c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
