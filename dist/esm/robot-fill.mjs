export const name="robot-fill";
export const id="dl_a494afbca3b64830ab4d";
export const url=new URL("../icons/development/ai-robots/robot/robot-fill.svg?v=c969f03339114964a2e7ac516616c3620695ade3aab8411c9f355f3afacf631d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
