export const name="chevrons-left-right-light";
export const id="dl_f23b5d15b1dd4882a073";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-left-right/chevrons-left-right-light.svg?v=ed8743b5c2fbac69491b2a1e216aaed66f22467cfa2847b90c0afa3c871fd4ba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
