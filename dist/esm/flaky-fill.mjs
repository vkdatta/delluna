export const name="flaky-fill";
export const id="dl_14abbf11e11a90915826";
export const url=new URL("../icons/ui/status-alerts/flaky/flaky-fill.svg?v=2e7aace693ec91063dba0b0a571d8afec422b44f3bad226cee51f670cdfdbaf2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
