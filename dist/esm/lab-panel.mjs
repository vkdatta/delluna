export const name="lab-panel";
export const id="dl_42bbb8fbe3ef062c25ec";
export const url=new URL("../icons/health-medical/science-lab/lab-panel/lab-panel.svg?v=7cfd4f1f8b6bf3e72107d6be94fe4e7dfc2220f93a59a3280967b9200d59273b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
