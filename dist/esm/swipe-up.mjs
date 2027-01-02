export const name="swipe-up";
export const id="dl_6df51cbfaf9ff7595e29";
export const url=new URL("../icons/mobile/gestures-sensors/swipe-up/swipe-up.svg?v=e4b318f65ed271901162d673fa022cdb091b685b3d75764390df3daa5c4aa3ed",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
