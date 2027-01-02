export const name="equals";
export const id="dl_9409f92a92fe46b9a146";
export const url=new URL("../icons/math/operators/equals/equals.svg?v=1a389767db537cbabc30e761a64ca8f40dc58b42ca73971a6f1dd688e69f3ac3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
