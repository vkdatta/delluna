export const name="ramp-left-fill";
export const id="dl_2eb9346477ad8f752c4f";
export const url=new URL("../icons/arrows/straight/ramp-left/ramp-left-fill.svg?v=e303b1e5bdf90db1a1bfd223657c083e539e63ee785494371ab7da918fccef95",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
