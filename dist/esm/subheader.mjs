export const name="subheader";
export const id="dl_f3b539fbad344a471873";
export const url=new URL("../icons/text-editing/headings-fonts/subheader/subheader.svg?v=b9775e99113e35563d24dad8e93ce3da721120a76b99558eefbf153837e00a41",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
