export const name="pix-logo-light";
export const id="dl_d7491cd7bd384fe4a0f4";
export const url=new URL("../icons/brands/logos/pix-logo/pix-logo-light.svg?v=b84646c63d626fada18c274139d272a18b6654342cfb732f5d008cb7b7505d23",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
