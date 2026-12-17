export const name="text-align-center-bold";
export const id="dl_8ad20f487e75f87758cf";
export const url=new URL("../icons/text-editing/alignment/text-align-center/text-align-center-bold.svg?v=bf2f4a41a844e3c21021852205533c633122d01cc365a3e850380c3ecd22bcbb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
