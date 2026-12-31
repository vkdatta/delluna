export const name="google-photos-logo-thin";
export const id="dl_b425eaf292b743f69782";
export const url=new URL("../icons/brands/logos/google-photos-logo/google-photos-logo-thin.svg?v=6a5d514fb8db2200d6b44b942259a48a00236c72b771de1a6689656ff7ff2a4a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
