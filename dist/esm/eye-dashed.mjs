export const name="eye-dashed";
export const id="dl_d92020db37c844a285a5";
export const url=new URL("../icons/ui/visibility/eye-dashed/eye-dashed.svg?v=a09459bbbd615993ea9961797e76d9cd3acd719af940e5f259b49f984078757f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
