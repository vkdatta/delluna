export const name="seal-question-fill";
export const id="dl_edb5007a16a28c64f565";
export const url=new URL("../icons/security/shields-protection/seal-question/seal-question-fill.svg?v=ceb4029a364344fc50b14c88fb9c1f8fab4d63030c435705b3f9c37b57a60d80",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
