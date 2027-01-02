export const name="arrow-back-2-fill";
export const id="dl_c56e83b74eb7c3ca00b5";
export const url=new URL("../icons/arrows/straight/arrow-back-2/arrow-back-2-fill.svg?v=583e3b22e4b0cf3998105da2cb398cc7e336367b928f4186908d15394731d2b2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
