export const name="threat-intelligence";
export const id="dl_b5ce057b683b2435b48b";
export const url=new URL("../icons/development/code/threat-intelligence/threat-intelligence.svg?v=ef7245baad73f28096bcc06572959edaba1cc737cddcf6ddee0951d66580867a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
