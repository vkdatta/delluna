export const name="chevron-line-down-fill";
export const id="dl_8906e1da9da3406e88dd";
export const url=new URL("../icons/delluna-arrows-chevrons/chevron-line-down/chevron-line-down-fill.svg?v=a1ce932051a8f315df16a29b6566619e7aa962874f80b1882c7a259a88b4601d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
