export const name="chevron-line-up-light";
export const id="dl_8d2c00142e3c46679528";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-line-up/chevron-line-up-light.svg?v=a0676038c111b61e6c89d25c0bd671b37d9f9f396f88576347933e54b0d22fe5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
