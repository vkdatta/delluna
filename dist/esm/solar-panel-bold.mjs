export const name="solar-panel-bold";
export const id="dl_7555a4a251aa24b372ac";
export const url=new URL("../icons/tools-energy/power-electricity/solar-panel/solar-panel-bold.svg?v=21e1ef7a2b0c29ec760da7ac37415c7e8cfc944d0e6de416dc7ddd521d7a8500",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
