export const name="smiley-stressed-fill";
export const id="dl_c523e6b85e1d9076937f";
export const url=new URL("../icons/people/faces-emotions/smiley-stressed/smiley-stressed-fill.svg?v=083501fe301fa4d803667f8f0a7ee0246bbf5d2fe89cc80982a1296e31efe9f7",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
