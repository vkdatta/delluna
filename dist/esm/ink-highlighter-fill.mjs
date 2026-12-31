export const name="ink-highlighter-fill";
export const id="dl_49d19e6bbd8e7a3341d3";
export const url=new URL("../icons/drawing-design/drawing-tools/ink-highlighter/ink-highlighter-fill.svg?v=a9b72438bfc6c3193e4b23bbce1ae27012cfbc569b181cfbd7f4d4caa2d841ae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
