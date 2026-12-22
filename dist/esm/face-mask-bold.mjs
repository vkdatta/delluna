export const name="face-mask-bold";
export const id="dl_44097ed78571469ba883";
export const url=new URL("../icons/people/faces-emotions/face-mask/face-mask-bold.svg?v=0fddc87b50b77b1743627e44f708bfb26e9a8ccf5ee4a76042559117df572f68",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
