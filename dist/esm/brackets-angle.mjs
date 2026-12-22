export const name="brackets-angle";
export const id="dl_5f0ccf38872d4d4b8948";
export const url=new URL("../icons/text-editing/formatting/brackets-angle/brackets-angle.svg?v=8b0e8473d7d3340d52cd1a2e5099236c12db4a85f405b0ced2ed36d5f1d3222b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
