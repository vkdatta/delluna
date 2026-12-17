export const name="arrow-bend-up-left-thin";
export const id="dl_44a183f7c44b4121b24c";
export const url=new URL("../icons/arrows/straight/arrow-bend-up-left/arrow-bend-up-left-thin.svg?v=91cf7a4b6a74518eb8fcad86d97e51c8ca379ccadab6ab01635ba96913d5acb4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
