export const name="touch-double";
export const id="dl_6d1d4e4255b8ab75c641";
export const url=new URL("../icons/mobile/gestures-sensors/touch-double/touch-double.svg?v=8fd3615b67d096f81fffca23d43a7cf6151b723ee0ac0eb203867742c323b0bb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
