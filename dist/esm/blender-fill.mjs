export const name="blender-fill";
export const id="dl_dbac48edfb789527c9e3";
export const url=new URL("../icons/smart-home/appliances-kitchen/blender/blender-fill.svg?v=4bf151e75ae9384e05896490ddf66c24f409f6e767f48381f7ffdbb9ff0701ae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
