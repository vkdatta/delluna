export const name="bell-simple-slash-bold";
export const id="dl_25feac8c19034981bb88";
export const url=new URL("../icons/ui/status-alerts/bell-simple-slash/bell-simple-slash-bold.svg?v=d3ec9ad3349b5d1fd0db5b8c96fa698b917016c3e6dae1ef1a8f33102445de3b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
