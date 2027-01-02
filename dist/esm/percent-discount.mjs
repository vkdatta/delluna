export const name="percent-discount";
export const id="dl_b76e2ac5b4f338c61aab";
export const url=new URL("../icons/math/operators/percent-discount/percent-discount.svg?v=1f3fdb4e0348feba8e20361b3a92d5b5165cbe9e06d19ee3e7aa0c3ef12ee54d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
