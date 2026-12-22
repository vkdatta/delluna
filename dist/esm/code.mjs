export const name="code";
export const id="dl_6866cab24c5dfbb81a90";
export const url=new URL("../icons/development/code/code/code.svg?v=c08da6a2bfcb43a93b5217f48f1ce2e11c6245a40639e5fb44984446ea3c41d8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
