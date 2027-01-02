export const name="roller-shades-closed-fill";
export const id="dl_73353b9962e27fb356e9";
export const url=new URL("../icons/smart-home/doors-windows-furniture/roller-shades-closed/roller-shades-closed-fill.svg?v=fff1831b5360a46fc7da932d07f22259cb31bab47362583cb5b69ec0de4ecb27",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
