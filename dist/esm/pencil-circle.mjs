export const name="pencil-circle";
export const id="dl_08b9d2f0ecb34faa9ff4";
export const url=new URL("../icons/drawing-design/drawing-tools/pencil-circle/pencil-circle.svg?v=fe5fca06866216f7de475b0aeb7406cf31468437bd2970411da37b18aab38641",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
