export const name="link-2-off";
export const id="dl_236ce09ff08f463fbf94";
export const url=new URL("../icons/communication/sharing-links/link-2-off/link-2-off.svg?v=ae9806f2d52ba06acf80a686ffc3797c56d48d90532de935abb73600f1faf852",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
