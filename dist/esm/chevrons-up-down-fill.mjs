export const name="chevrons-up-down-fill";
export const id="dl_71f8d97c9cc74c50a27d";
export const url=new URL("../icons/delluna-arrows-chevrons/chevrons-up-down/chevrons-up-down-fill.svg?v=600a35275c430940e64af781a22d7ae70877f15735803d68f1627f6313b22c68",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
