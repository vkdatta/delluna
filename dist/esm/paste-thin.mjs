export const name="paste-thin";
export const id="dl_44cc2f052a77469d9955";
export const url=new URL("../icons/cut-copy-paste-delluna-weights/paste/paste-thin.svg?v=6554d1b480bd81c4c27de593e99b5ca161c5f267a53f46ce1960bc0919f31f11",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
