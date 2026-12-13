export const name="parasol";
export const id="dl_2b668dc347994e8eb1f5";
export const url=new URL("../icons/leisure/sports/parasol/parasol.svg?v=e36fc0c4973f9e4f6b0c57035c9a16c414b8cf81f7d8500b4eee16e7893709f5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
