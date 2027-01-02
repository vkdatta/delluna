export const name="stadium-fill";
export const id="dl_54095d14758b80e4d470";
export const url=new URL("../icons/maps-places/buildings/stadium/stadium-fill.svg?v=5bc2d770fb092cb85b1c246c62a48b74bdd5a785be3846b6b2027d61dce73b95",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
