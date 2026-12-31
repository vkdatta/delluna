export const name="keep-public-fill";
export const id="dl_635e387110a4a5e0dc26";
export const url=new URL("../icons/maps-places/globes-world/keep-public/keep-public-fill.svg?v=ee03dde3cb13be347963f1d105ff89924e9808c98d817504bbc271f8457f9f30",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
