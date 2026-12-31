export const name="copy";
export const id="dl_77480153d3db17f90317";
export const url=new URL("../icons/cut-copy-paste-delluna-weights/copy/copy.svg?v=fdde1565588e02554877f3e84f3aa015cd9e4c5e7c669622dbf78159895b768a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
