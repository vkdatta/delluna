export const name="messenger-logo-thin";
export const id="dl_8dd6d273c16244189386";
export const url=new URL("../icons/brands/logos/messenger-logo/messenger-logo-thin.svg?v=251dcb308ef97f599d594a89f4c593fa3d2b8a98e7fc634f08ef9195a576614d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
