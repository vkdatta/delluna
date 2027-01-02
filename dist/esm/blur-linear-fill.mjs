export const name="blur-linear-fill";
export const id="dl_9ff13591b84b8e126501";
export const url=new URL("../icons/media/image-editing/blur-linear/blur-linear-fill.svg?v=00e9ce6fa151898744beb65ddadd23b9c4a40f19da5fcd84864c594a1afb73f8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
