export const name="splitscreen-landscape";
export const id="dl_f5c28937299bbaa7cd77";
export const url=new URL("../icons/ui/layout-panels/splitscreen-landscape/splitscreen-landscape.svg?v=3d6a69044fd609f5989d82a0c0d5dbf5076e107377da31bed05410f1e2717574",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
