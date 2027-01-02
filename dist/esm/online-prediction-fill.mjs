export const name="online-prediction-fill";
export const id="dl_9ce4d5d7788ea62cabb8";
export const url=new URL("../icons/development/code/online-prediction/online-prediction-fill.svg?v=9fd1e66416c4df2771421bcb4306abc3bf1cc9bfb5a2eb2c653931670ed09ab9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
