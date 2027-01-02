export const name="hvac-max-defrost-fill";
export const id="dl_be13393e998b6cf2128c";
export const url=new URL("../icons/smart-home/climate-hvac/hvac-max-defrost/hvac-max-defrost-fill.svg?v=6ae9b9aab270a530bb427d599b3f9e979e88b8eb4bfdeec2ca7645f0200dbe22",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
