export const name="anchor-simple-light";
export const id="dl_6973ad4c38f74f69b472";
export const url=new URL("../icons/transport/air-sea/anchor-simple/anchor-simple-light.svg?v=55eae6e1363350d17a2f534c7d75aa0b7a7a778a848bcbf09e75e044e0190a53",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
