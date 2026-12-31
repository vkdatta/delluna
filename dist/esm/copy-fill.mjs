export const name="copy-fill";
export const id="dl_f169698966cd433c88d0";
export const url=new URL("../icons/cut-copy-paste-delluna-weights/copy/copy-fill.svg?v=8a839cb4f52bde8a5f5a28e8ee75666a14269499f90fdf39f26f8bf8093f81c8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
