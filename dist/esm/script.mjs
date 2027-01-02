export const name="script";
export const id="dl_ff18de02e0757c21bdab";
export const url=new URL("../icons/development/code/script/script.svg?v=d514e31ebabb03c6a0ab78b02db88a038df6b8b2d4177b1c5d682c36553fb2b7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
