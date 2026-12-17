export const name="pen-fill";
export const id="dl_101127f5f890442eaacd";
export const url=new URL("../icons/drawing-design/drawing-tools/pen/pen-fill.svg?v=86b0468392be9dbad65edb10f67e74e07b52814bcc134f25c5f41961cb6d8a08",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
