export const name="deployed_code_history-fill";
export const id="dl_175af8f6d668e46c8869";
export const url=new URL("../icons/development/code/deployed_code_history/deployed_code_history-fill.svg?v=5a114bb16752f3372bd455d98f24d2da3351b3855c74b8556c33bd95b90fdaf2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
