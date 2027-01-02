export const name="measuring-tape-fill";
export const id="dl_bab7bedd4fee959f4e2c";
export const url=new URL("../icons/tools-energy/hand-tools/measuring-tape/measuring-tape-fill.svg?v=766cece650c02beb166c4e0bd0f7b38a39e9587848abaddaac64fdcee63bb232",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
