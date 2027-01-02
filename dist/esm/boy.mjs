export const name="boy";
export const id="dl_4bd6eaa691ec7b8aad0a";
export const url=new URL("../icons/people/body-demographics/boy/boy.svg?v=6d575bfd6a515d697391ea3705b1e587589b8926de9e24b533bcbaea557dd56d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
