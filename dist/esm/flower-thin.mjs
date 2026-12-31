export const name="flower-thin";
export const id="dl_4fffc55b1260490d9e14";
export const url=new URL("../icons/nature/plants-trees/flower/flower-thin.svg?v=92fcaf1a7cf8b11b206e35998e8331f9f7f652412fba7a063f371915373b38fe",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
