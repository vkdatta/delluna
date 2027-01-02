export const name="call-quality";
export const id="dl_4e80900d018418c4d9aa";
export const url=new URL("../icons/communication/calls-contacts/call-quality/call-quality.svg?v=b5599f8df105cc4d09b9134db5c65870fbc6da61d26f696e952ab0220c656396",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
