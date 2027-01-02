export const name="heat-pump-fill";
export const id="dl_d6b631725dc92642b05e";
export const url=new URL("../icons/smart-home/climate-hvac/heat-pump/heat-pump-fill.svg?v=85455099a587f01848e043894bfcfc4365cedf4ae088c95e8805ced2a930d569",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
