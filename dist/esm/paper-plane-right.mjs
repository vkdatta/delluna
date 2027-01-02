export const name="paper-plane-right";
export const id="dl_8c3b57a08cab449dbfff";
export const url=new URL("../icons/communication/sharing-links/paper-plane-right/paper-plane-right.svg?v=60c83f74dd5e1e2860dd2bb780afa6bec9f8b7d523a87c3e996c34b2d4c12d4c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
