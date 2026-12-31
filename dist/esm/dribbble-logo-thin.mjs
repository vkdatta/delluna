export const name="dribbble-logo-thin";
export const id="dl_0cfea7b3fb1f4e0c894c";
export const url=new URL("../icons/brands/logos/dribbble-logo/dribbble-logo-thin.svg?v=77450ef9fd32fddc758813dcc4aa9513643199a21c4c139843052e3b214f918a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
