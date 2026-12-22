export const name="vertical-distribute-fill";
export const id="dl_153acc24980991d7be30";
export const url=new URL("../icons/ui/alignment-distribution/vertical-distribute/vertical-distribute-fill.svg?v=2c483c3189382522b34ba4baa890b8d919fc0250bc2473b3c1aec2dacb2eedd2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
