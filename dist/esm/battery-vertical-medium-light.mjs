export const name="battery-vertical-medium-light";
export const id="dl_0a2f4670b29244678674";
export const url=new URL("../icons/mobile/battery/battery-vertical-medium/battery-vertical-medium-light.svg?v=cce07e11d34f7da92082d3aac0b7825c11b86f0277f827534b33fb0ea27ee97f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
