export const name="chalkboard-simple-bold";
export const id="dl_f0184edbe4734f579279";
export const url=new URL("../icons/education-work/school-learning/chalkboard-simple/chalkboard-simple-bold.svg?v=3036c7b3a9cb0561fabdb100baa523eac4745fc495780685fd5621d5842f9490",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
