export const name="mask-sad";
export const id="dl_f9ce8cde71664547bec3";
export const url=new URL("../icons/health-medical/medical-care/mask-sad/mask-sad.svg?v=832dffe94fc1fd961252f802a1e66d6a0c4bfe0794ea730e953725c7f3b0569a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
