export const name="sick-fill";
export const id="dl_6f7bdec689ee488112cc";
export const url=new URL("../icons/health-medical/medical-care/sick/sick-fill.svg?v=ef94ec22962c136f1fd624b95e38241cef094c6b3054e54786ea4561353664d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
