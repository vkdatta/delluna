export const name="privacy_tip-fill";
export const id="dl_f590c97e0da84fceb0be";
export const url=new URL("../icons/security/keys-passwords/privacy_tip/privacy_tip-fill.svg?v=e017d0c3f7edac31171fbbe94e7aeafb43b9377b87508d7b149aa03e36280ca4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
