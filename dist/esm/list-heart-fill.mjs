export const name="list-heart-fill";
export const id="dl_91183aa6dc3a476f8265";
export const url=new URL("../icons/text-editing/lists/list-heart/list-heart-fill.svg?v=edc1946f41c2a7f5ff5292e0bfa8ea06453915c853472c35e223adbc49d7e589",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
