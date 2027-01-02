export const name="smiley-satisfied";
export const id="dl_094b967eadcd225d86ef";
export const url=new URL("../icons/people/faces-emotions/smiley-satisfied/smiley-satisfied.svg?v=88b6a6737852b799c1595331e8b51ab903667c35ff1feee438f26d24985e350a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
