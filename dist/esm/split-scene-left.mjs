export const name="split-scene-left";
export const id="dl_97aefff51bb6ffff846b";
export const url=new URL("../icons/ui/layout-panels/split-scene-left/split-scene-left.svg?v=fad2a5cfcb87b999c0c159e3ba911e604ad59f0ed3ee532e0147eb408d21fd74",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
