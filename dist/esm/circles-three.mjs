export const name="circles-three";
export const id="dl_91379157fa7945879212";
export const url=new URL("../icons/shapes/basic-shapes/circles-three/circles-three.svg?v=21915c91ae1c546d8219f70046eacbdb9e96d04d8c2f135c7134e8d8ba77195b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
