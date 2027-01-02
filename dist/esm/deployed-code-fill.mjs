export const name="deployed-code-fill";
export const id="dl_a1ef3363f964ca59678a";
export const url=new URL("../icons/development/code/deployed-code/deployed-code-fill.svg?v=e11f8e50048d2f9155e449f45cd5e67e48517866b42446d91c4016102b9457c3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
