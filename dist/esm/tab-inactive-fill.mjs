export const name="tab-inactive-fill";
export const id="dl_7a13e96c582d9afe28fd";
export const url=new URL("../icons/ui/windows-tabs/tab-inactive/tab-inactive-fill.svg?v=5fb2309a952dbed12ddce8b3966d11ea00c669e625bcd9db51c10e477cd31cd4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
