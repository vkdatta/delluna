export const name="masks-fill";
export const id="dl_ce2a2d76ea7e9288c250";
export const url=new URL("../icons/health-medical/medical-care/masks/masks-fill.svg?v=46c1d1299c0ecc61d031d7d6469bca59a92051f98f3be6fc9b5c141311c43056",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
