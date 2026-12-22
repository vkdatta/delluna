export const name="mirror-round";
export const id="dl_71b922cc747d4ff9a9b7";
export const url=new URL("../icons/drawing-design/color-effects/mirror-round/mirror-round.svg?v=b963aebd87b6b22df78372f431145208f830cb3a61d61c29fe875a4be36ad7b7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
