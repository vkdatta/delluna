export const name="cube-focus-light";
export const id="dl_2ce73ddfd62745728e9f";
export const url=new URL("../icons/shapes/basic-shapes/cube-focus/cube-focus-light.svg?v=791e1fd54e3100886df2dae7c233a948634f3e695a0ec62bee56edc395c3f0e9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
