export const name="arrow-big-left-dash-duotone";
export const id="dl_4f68bf326e0d4e00aec7";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-left-dash/arrow-big-left-dash-duotone.svg?v=e96dfe87383a592a68fbe0a3beaaa2d5c14dcceb3d121ce00881b1c9a403159a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
