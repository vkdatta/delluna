export const name="arrow-circle-up-right-duotone";
export const id="dl_a2d71074431c46109ac7";
export const url=new URL("../icons/arrows/in-circle-square/arrow-circle-up-right/arrow-circle-up-right-duotone.svg?v=1dbbccc5ea8fb003dd66f3a1058c651ecc5a8f100bd167177b282f6db9ed1fb5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
