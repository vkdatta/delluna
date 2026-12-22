export const name="mobile-cancel";
export const id="dl_710458e1f4b39bf87028";
export const url=new URL("../icons/mobile/phone/mobile-cancel/mobile-cancel.svg?v=0f4d877706aae84a5662b424dbce7ca3ae57aa96e61b96056d504476ec1c3763",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
