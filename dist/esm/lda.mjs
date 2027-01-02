export const name="lda";
export const id="dl_e6074cca2db52f0090a7";
export const url=new URL("../icons/development/code/lda/lda.svg?v=24a983d776a3283ff0ae0d64eb4f88204bca2d73d5d0fd4772061a9cda0d5c52",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
