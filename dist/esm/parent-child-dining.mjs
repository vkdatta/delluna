export const name="parent-child-dining";
export const id="dl_6a4c6b951be098abac82";
export const url=new URL("../icons/people/body-demographics/parent-child-dining/parent-child-dining.svg?v=faf6f23882f2873ba775ae8cee0798df9310de0d986ea4a42688af4fc82eb78d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
