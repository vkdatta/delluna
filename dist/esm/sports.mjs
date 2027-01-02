export const name="sports";
export const id="dl_eeaf27ec7f9267f60170";
export const url=new URL("../icons/leisure/sports/sports/sports.svg?v=3b17e5da81ff80bf44f04644ce6f63129354e2ba1fe01338934789ff9ac3016c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
