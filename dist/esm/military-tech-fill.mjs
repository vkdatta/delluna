export const name="military-tech-fill";
export const id="dl_fd1aceee2df1745f4c05";
export const url=new URL("../icons/leisure/sports/military-tech/military-tech-fill.svg?v=5e8f290a1d419f696af2d138827d4deabe9f1934100b9ee4a438d0d10907589b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
