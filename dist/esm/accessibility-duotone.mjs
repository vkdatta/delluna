export const name="accessibility-duotone";
export const id="dl_d56adc9d5f7d450caa16";
export const url=new URL("../icons/icons/accessibility/accessibility-duotone.svg?v=8002cad370bbc78f84864c7e352a9176f2d431cee152aaceab3059a11678d3ed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
