export const name="stroke-full";
export const id="dl_9f9497904aa808048af0";
export const url=new URL("../icons/health-medical/anatomy-specialties/stroke-full/stroke-full.svg?v=cab62279cf4a88b9ac506686a3302f7c3a9292e8e69367d8842d976b1aee1dd0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
