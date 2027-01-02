export const name="support-agent-fill";
export const id="dl_7d4b67f776264f22e69d";
export const url=new URL("../icons/development/ai-robots/support-agent/support-agent-fill.svg?v=330e781f48bbe262012eceb6d205928c697e1d5736afa64dbab28db3b35a9970",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
