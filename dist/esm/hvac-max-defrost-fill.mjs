export const name="hvac-max-defrost-fill";
export const id="dl_be13393e998b6cf2128c";
export const url=new URL("../icons/smart-home/climate-hvac/hvac-max-defrost/hvac-max-defrost-fill.svg?v=16299c178a7db8005264b536f763840740d78d647ded600e9448a6e968ec709e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
