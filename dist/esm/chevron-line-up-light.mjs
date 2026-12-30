export const name="chevron-line-up-light";
export const id="dl_8d2c00142e3c46679528";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-line-up/chevron-line-up-light.svg?v=f834455c5d5fbe7afc818ed5146d65e03126618add9f4dc0050e08d9603cc7b9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
