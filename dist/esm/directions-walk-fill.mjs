export const name="directions-walk-fill";
export const id="dl_4053fc5871452e98e2d9";
export const url=new URL("../icons/health-medical/fitness-wellness/directions-walk/directions-walk-fill.svg?v=35d9ed24e458766fb65cc120f6311b1cf3ba03c7d7761db2ae8846590ac4e249",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
