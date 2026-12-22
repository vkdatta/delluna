export const name="arrow_back_2";
export const id="dl_128f9de8b43869c0a045";
export const url=new URL("../icons/arrows/straight/arrow_back_2/arrow_back_2.svg?v=84d1f584d66df071ef2bf166347e53ab19b45305ab54a1565fe8528984e6c7d0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
