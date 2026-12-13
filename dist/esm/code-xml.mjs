export const name="code-xml";
export const id="dl_7496080b2a4e44b19df0";
export const url=new URL("../icons/development/code/code-xml/code-xml.svg?v=0bd63c1fc2a4ea2989437aeb3887d7374ea6e3ad03281fb7df2d7dbc906a5048",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
