export const name="lasso-thin";
export const id="dl_3d1374142e614cc6b733";
export const url=new URL("../icons/shapes/geometry-vector/lasso/lasso-thin.svg?v=f1d1b9c709adab54b9ccfa4c4546a3e75e15b44f72a49927a8fb8efc2e7377dc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
