export const name="two-pager";
export const id="dl_183b413de512377c5047";
export const url=new URL("../icons/files-storage/documents-notes/two-pager/two-pager.svg?v=c8faa2170ce9a116faab340e2faaafc0b1bc89d05ff0c09fdf2120997c7a673c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
