export const name="interests";
export const id="dl_f31281c0a5b103c9ada9";
export const url=new URL("../icons/symbols/ratings-favorites/interests/interests.svg?v=180bbe9cb08f94182011caa35695098741a939ff98db3295cf6bb7b1910944ae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
