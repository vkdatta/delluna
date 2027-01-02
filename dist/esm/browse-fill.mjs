export const name="browse-fill";
export const id="dl_06046432aa20dc63b453";
export const url=new URL("../icons/ui/windows-tabs/browse/browse-fill.svg?v=f0d12903b77367503a567026b4c939a0f5c7cbd43d3f94f5749b53fa9cd2d274",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
