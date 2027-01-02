export const name="vertical-distribute-fill";
export const id="dl_153acc24980991d7be30";
export const url=new URL("../icons/ui/alignment-distribution/vertical-distribute/vertical-distribute-fill.svg?v=1bbef60b33d9f5d93b38127041ba00c0477003bdf535cf0d9c4b0a544ee52f63",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
