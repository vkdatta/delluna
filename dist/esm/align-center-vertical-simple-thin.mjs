export const name="align-center-vertical-simple-thin";
export const id="dl_8de8cefc20b2430d9b35";
export const url=new URL("../icons/ui/alignment-distribution/align-center-vertical-simple/align-center-vertical-simple-thin.svg?v=4d12a3065293fd8bef710286771b9018002f1db2233e4aed6e6267d95b3cd975",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
