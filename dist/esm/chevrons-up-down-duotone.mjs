export const name="chevrons-up-down-duotone";
export const id="dl_c5c584318e0040418096";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-up-down/chevrons-up-down-duotone.svg?v=9bac401367fce5a88e2b18cd3757f8b5456ec6888634fe3cbf41f8e36b169009",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
