export const name="iteration-cw";
export const id="dl_4d39cc97b956484f8ca2";
export const url=new URL("../icons/arrows/turns-curves/iteration-cw/iteration-cw.svg?v=1d7c05e1f3a4ba33553003fa72aff0aa7cfd1ae15ab7d1a40d4fc43f7778938d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
