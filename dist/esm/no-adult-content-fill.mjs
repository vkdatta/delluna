export const name="no-adult-content-fill";
export const id="dl_605a804ecd6f3fb47922";
export const url=new URL("../icons/ui/actions/no-adult-content/no-adult-content-fill.svg?v=9beea8531e49b84ebbd63a7da028d027d4152b21f7731be6292811eb0a389c2a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
