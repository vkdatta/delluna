export const name="tactic-fill";
export const id="dl_51e16879da39e2acfc21";
export const url=new URL("../icons/misc/other/tactic/tactic-fill.svg?v=c3728662b92bf471ff1526ed8bda31a7c1f03163bad579fcbf0557feadeada79",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
