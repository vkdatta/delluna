export const name="phone-plus";
export const id="dl_4e62e4f3fc954b13ac8f";
export const url=new URL("../icons/communication/calls-contacts/phone-plus/phone-plus.svg?v=d5176952eb6cf11dfee4b30101b5335fd3f4c28c90b238add29b9a5a5ef89236",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
