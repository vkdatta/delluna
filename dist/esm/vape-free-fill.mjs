export const name="vape-free-fill";
export const id="dl_ea921ad169dc69b583b9";
export const url=new URL("../icons/health-medical/medical-care/vape-free/vape-free-fill.svg?v=254a37614816a764a991a1801742126175136038da5b48c42b027a6062f2b4ca",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
