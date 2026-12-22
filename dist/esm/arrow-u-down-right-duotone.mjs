export const name="arrow-u-down-right-duotone";
export const id="dl_728f9c8b23aa4710a0dd";
export const url=new URL("../icons/arrows/straight/arrow-u-down-right/arrow-u-down-right-duotone.svg?v=2024899a587cc2951c8e919a4ed846efdc3b8b64cb4b11e69029f1d294c605fd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
