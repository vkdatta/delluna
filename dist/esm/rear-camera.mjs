export const name="rear-camera";
export const id="dl_ce35ce0e10592dacaced";
export const url=new URL("../icons/media/photography-camera/rear-camera/rear-camera.svg?v=dae6499b939aa2098105e681f4741c0cc97fe59ad473fa42b9540adfed40bf01",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
