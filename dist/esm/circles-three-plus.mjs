export const name="circles-three-plus";
export const id="dl_5d370a495ced4d459a18";
export const url=new URL("../icons/math/operators/circles-three-plus/circles-three-plus.svg?v=9714f15781125ac9ee1c646e246ce1f01cde913a68667a2b93053bdff7ef98eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
