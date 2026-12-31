export const name="arrow-up-left-thin";
export const id="dl_d28003c625e0473b82f0";
export const url=new URL("../icons/arrows/straight/arrow-up-left/arrow-up-left-thin.svg?v=6bcfe8b25216ed4b0b80ab25c126426855dd6ad5b9afa5a721b831a727834919",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
