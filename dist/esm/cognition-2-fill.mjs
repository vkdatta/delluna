export const name="cognition-2-fill";
export const id="dl_e8ea80e389790c4ec1ac";
export const url=new URL("../icons/health-medical/anatomy-specialties/cognition-2/cognition-2-fill.svg?v=4af7a460f6d36993810ce83a35a3f09a0dfec452d22845c6cae75cd234156b13",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
