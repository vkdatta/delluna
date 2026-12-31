export const name="arrow-elbow-left-light";
export const id="dl_cfa9fa22d4c24e50bf3f";
export const url=new URL("../icons/arrows/straight/arrow-elbow-left/arrow-elbow-left-light.svg?v=47f697f425408046f032b55427cac414f497d82d658541651bde7d0df107e0d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
