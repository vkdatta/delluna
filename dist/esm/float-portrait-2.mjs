export const name="float-portrait-2";
export const id="dl_f304e030677affa87629";
export const url=new URL("../icons/ui/layout-panels/float-portrait-2/float-portrait-2.svg?v=2783d868565fd7487742421ff3d612d996de633c869490f69c1dfa68ed22874b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
