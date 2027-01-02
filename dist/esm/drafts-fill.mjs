export const name="drafts-fill";
export const id="dl_356b6b971a9b33ad9e23";
export const url=new URL("../icons/communication/email/drafts/drafts-fill.svg?v=4ff21c540690b7ace417d02b61883a60b9b438369485122858cbebbcecc05368",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
