export const name="link-2";
export const id="dl_984bfef8abdf48f79539";
export const url=new URL("../icons/communication/sharing-links/link-2/link-2.svg?v=55b4b13a070ee02f676f5139b30f1908a8f3fe09b24b9bcb582107632276b501",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
