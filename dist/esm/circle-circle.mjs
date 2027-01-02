export const name="circle-circle";
export const id="dl_e502e89de8889390603b";
export const url=new URL("../icons/shapes/basic-shapes/circle-circle/circle-circle.svg?v=0fdcea064b8b7ee2afa4af02d93558210cf38c016588d54c97dcfc4db8942886",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
