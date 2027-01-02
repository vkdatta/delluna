export const name="swipe-down";
export const id="dl_8a178416e707ace69f5b";
export const url=new URL("../icons/mobile/gestures-sensors/swipe-down/swipe-down.svg?v=16f79cfd3e45623ced5eafec0059a502c890be655124990c85c6fe7703fd5edc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
