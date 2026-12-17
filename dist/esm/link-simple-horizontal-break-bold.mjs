export const name="link-simple-horizontal-break-bold";
export const id="dl_abde19a1916e4efe89a9";
export const url=new URL("../icons/communication/sharing-links/link-simple-horizontal-break/link-simple-horizontal-break-bold.svg?v=fbb485906d0b2add4562762647174c0062ea704c72aaf42c2953205a761d5af9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
