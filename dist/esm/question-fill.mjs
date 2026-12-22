export const name="question-fill";
export const id="dl_a263050be5af4a15bde2";
export const url=new URL("../icons/ui/status-alerts/question/question-fill.svg?v=91390e2c8d076dedcf73ec4ffc5ac6531dbf93aadac7e0907ba1cfb9e95a145b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
