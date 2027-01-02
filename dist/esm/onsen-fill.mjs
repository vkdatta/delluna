export const name="onsen-fill";
export const id="dl_c9881f10cf717dc3884d";
export const url=new URL("../icons/health-medical/fitness-wellness/onsen/onsen-fill.svg?v=86e26591a081e296fa2cc6f68716cdf0e8f19d4aceda0146303cdf7ea4b5b020",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
