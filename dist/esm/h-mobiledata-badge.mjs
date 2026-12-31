export const name="h-mobiledata-badge";
export const id="dl_27ebad723cab125bafb7";
export const url=new URL("../icons/mobile/cellular-signal/h-mobiledata-badge/h-mobiledata-badge.svg?v=cf20f99a923da862a1affa8499715fae7990ded382146b086f44cddb94ec7f3c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
