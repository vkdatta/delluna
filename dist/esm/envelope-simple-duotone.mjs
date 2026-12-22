export const name="envelope-simple-duotone";
export const id="dl_c72fc38b2dfe4427a87d";
export const url=new URL("../icons/communication/email/envelope-simple/envelope-simple-duotone.svg?v=8cd858097658d41520072e3232a85185b697828751bb691bd54cd4960fc2d574",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
