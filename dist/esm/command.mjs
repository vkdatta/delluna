export const name="command";
export const id="dl_13a166a7c6ad4e109925";
export const url=new URL("../icons/development/code/command/command.svg?v=a7f8497d41206c3b02c887b93dde2cc47a9b903c00572bc04a8a618cda9a6259",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
