export const name="blinds_closed-fill";
export const id="dl_c7b3f2b6895b31fba65e";
export const url=new URL("../icons/smart-home/doors-windows-furniture/blinds_closed/blinds_closed-fill.svg?v=91bc675c22f6f9dd1548dfa68fe5726e505d80639b3f690b234ea20145a42a99",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
