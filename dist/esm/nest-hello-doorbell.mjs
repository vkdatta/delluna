export const name="nest-hello-doorbell";
export const id="dl_d0b0fdd3522826c09c3d";
export const url=new URL("../icons/smart-home/nest-devices/nest-hello-doorbell/nest-hello-doorbell.svg?v=4709a5276f527e8baa914cfb575e620051a9419c5819b3013da981983bdd531c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
