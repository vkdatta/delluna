export const name="unfold-vertical";
export const id="dl_78d888718edf4d18810f";
export const url=new URL("../icons/arrows/expand-collapse/unfold-vertical/unfold-vertical.svg?v=042979194d9c823a6651553adf801968549678c840c7950c348dfcf977d3ca16",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
