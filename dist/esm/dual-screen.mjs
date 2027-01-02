export const name="dual-screen";
export const id="dl_2c8411547eff66782156";
export const url=new URL("../icons/mobile/screen-display/dual-screen/dual-screen.svg?v=2205168d790628d8b6d81da32505123c1d048f4038e362b5ca8d06edae9dc1ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
