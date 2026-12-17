export const name="link-simple-horizontal-thin";
export const id="dl_fafeed5a059a490782f6";
export const url=new URL("../icons/communication/sharing-links/link-simple-horizontal/link-simple-horizontal-thin.svg?v=99c4afeb24ce6e87757b5fbcf2b5c41922d5d6e195a4c73c344eaa92cb3ad394",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
