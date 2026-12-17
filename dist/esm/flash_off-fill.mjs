export const name="flash_off-fill";
export const id="dl_5a8c3b8c2399099dbab5";
export const url=new URL("../icons/media/photography-camera/flash_off/flash_off-fill.svg?v=e8d8d87ffdfa83d60c02a41025be351e399c23524eff35554009c4e9e1b3b522",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
