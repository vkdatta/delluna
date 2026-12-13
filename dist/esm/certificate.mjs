export const name="certificate";
export const id="dl_eb961a9dfa1b4ff09e17";
export const url=new URL("../icons/education-work/legal-approval/certificate/certificate.svg?v=a38d489cbad88ce595fbf5236651b7f9430ec9b007996edfba9a2fbcd2d2f5d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
