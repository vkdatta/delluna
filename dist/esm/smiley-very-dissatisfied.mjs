export const name="smiley-very-dissatisfied";
export const id="dl_2d927c1c12f6003fbbcf";
export const url=new URL("../icons/people/faces-emotions/smiley-very-dissatisfied/smiley-very-dissatisfied.svg?v=c76ff80b1b7465b0c2ead0dfab5fe5fab016e0b0516b5001d5c35b5c37eca270",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
