export const name="paste";
export const id="dl_445434bff2fc67acf7e7";
export const url=new URL("../icons/cut-copy-paste-delluna-weights/paste/paste.svg?v=3124cfd67dd523b3aaa9f853215ce1dfb31674046566524869561ce4ccf01e9e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
