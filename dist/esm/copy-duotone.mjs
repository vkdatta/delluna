export const name="copy-duotone";
export const id="dl_5c99c4d8d75748fa80bf";
export const url=new URL("../icons/cut-copy-paste-delluna-weights/copy/copy-duotone.svg?v=772dba780ab90323ee53986d543489de903454c4f87e46d337623abfa028ea5d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
