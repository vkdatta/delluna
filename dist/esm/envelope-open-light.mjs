export const name="envelope-open-light";
export const id="dl_b6065285cce54200974f";
export const url=new URL("../icons/communication/email/envelope-open/envelope-open-light.svg?v=a2b4426a2d86655ab1df51c52b9c3da2ebee44a9f61be9fb7d9ce61a7c861abd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
