export const name="lock-open";
export const id="dl_43cf258b931d430694e8";
export const url=new URL("../icons/security/locks/lock-open/lock-open.svg?v=4ec6ab16c9b973654aa7fa914043675c666e868acd543ae68d23569925deb037",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
