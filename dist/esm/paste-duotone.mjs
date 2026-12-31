export const name="paste-duotone";
export const id="dl_1420e9c3a1b64a299316";
export const url=new URL("../icons/cut-copy-paste-delluna-weights/paste/paste-duotone.svg?v=04484371000063c88657f470f35e6aab37c7d5c559b0ecfa5140e49ea8b5fb3a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
