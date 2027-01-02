export const name="switch-fill";
export const id="dl_6ff45f774ddeac282e6a";
export const url=new URL("../icons/ui/selection-controls/switch/switch-fill.svg?v=b9531127c1d0e7f65023fee3bcd5739a70012120adbcaf03ed55b51021c1bdcb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
