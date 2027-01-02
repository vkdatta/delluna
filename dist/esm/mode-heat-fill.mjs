export const name="mode-heat-fill";
export const id="dl_35a98dda3d93451f4da3";
export const url=new URL("../icons/smart-home/climate-hvac/mode-heat/mode-heat-fill.svg?v=71f55d69565506d2d454489a5adc81f75f47b7b3f1655362562141118a4287b4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
