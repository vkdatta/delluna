export const name="brackets-angle-light";
export const id="dl_78285ce668da4701896c";
export const url=new URL("../icons/text-editing/formatting/brackets-angle/brackets-angle-light.svg?v=dd3868107efab67135831d05516d50a60822094a61e47fcee759ffbe58127fe7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
