export const name="raven";
export const id="dl_e0b2dafcffdf39e21a4d";
export const url=new URL("../icons/nature/animals-insects/raven/raven.svg?v=430a72612ec3b953ce1379bea92b665b0db845131fe116b618717ec850e82040",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
