export const name="nature-people-fill";
export const id="dl_cb2932fc9d60816da54a";
export const url=new URL("../icons/nature/plants-trees/nature-people/nature-people-fill.svg?v=116346cbd5d629395bcfdf8d1ca0ebfa9188828558973637c104c52a8b863579",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
