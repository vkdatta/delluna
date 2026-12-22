export const name="merge";
export const id="dl_27af7f72f8914c558c9e";
export const url=new URL("../icons/development/version-control/merge/merge.svg?v=7c58473702c5e85a2bbfcd69d4c1bfa031b2cc5c7353045565cec394f2a4ac20",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
