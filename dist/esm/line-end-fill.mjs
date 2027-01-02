export const name="line-end-fill";
export const id="dl_cd6a40304bcfc642ab55";
export const url=new URL("../icons/shapes/lines-dots-patterns/line-end/line-end-fill.svg?v=013ee1a92c41bcf7408642cbb7f52a6adbccb145ed9d980613639b6687f38803",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
