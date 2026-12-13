export const name="square-terminal";
export const id="dl_c41b627bbe03414580a0";
export const url=new URL("../icons/development/code/square-terminal/square-terminal.svg?v=a2c4b6c25282ac5d21ce7a63a16e8cc0c7ed2e15773c023e576ffac7549c66ea",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
