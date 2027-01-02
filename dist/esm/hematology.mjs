export const name="hematology";
export const id="dl_7bb65fea1ebe57112eb9";
export const url=new URL("../icons/health-medical/anatomy-specialties/hematology/hematology.svg?v=32d6014c2185afcd32e143886ec1de594ad2bfb8676cdacd960d338c482674f7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
