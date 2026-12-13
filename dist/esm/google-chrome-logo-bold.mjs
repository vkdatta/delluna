export const name="google-chrome-logo-bold";
export const id="dl_6907e819e1ac4523881f";
export const url=new URL("../icons/brands/logos/google-chrome-logo/google-chrome-logo-bold.svg?v=f22eb0406f34fd55d339b9bf1db6be9c0e8afc984ec1ef8449e0f503e67df1a2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
