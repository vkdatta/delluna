export const name="lda-fill";
export const id="dl_c8a4b0436aa3ebf6cd3a";
export const url=new URL("../icons/development/code/lda/lda-fill.svg?v=6c134bda8565f8d33477fbb831a57f751b400542d6d43fe83217e566f7a4b911",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
