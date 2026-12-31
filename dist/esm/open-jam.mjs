export const name="open-jam";
export const id="dl_4bbcd5dfccc1e7ba1f3a";
export const url=new URL("../icons/misc/other/open-jam/open-jam.svg?v=1dab73c6af145be267a71964e4f8889857856a42849705803be0de343a16a4bc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
