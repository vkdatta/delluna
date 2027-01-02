export const name="vacuum-2-on-fill";
export const id="dl_02942cfe67c1f36d3bd9";
export const url=new URL("../icons/smart-home/appliances-kitchen/vacuum-2-on/vacuum-2-on-fill.svg?v=2dc081e14a441cf5f185bd16995315b1efb714b8829aabce09b09ae1ccd663eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
