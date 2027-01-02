export const name="linked-services";
export const id="dl_6870d8c8639f44785bbf";
export const url=new URL("../icons/communication/sharing-links/linked-services/linked-services.svg?v=f932fe0e2c6d78fd07fccb4a3b2737ed3ae86141cb2cf769ef88c806acfa8062",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
