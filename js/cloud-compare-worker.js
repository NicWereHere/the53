function canonicalSave(v){if(Array.isArray(v))return '['+v.map(canonicalSave).join(',')+']';if(v!==null&&typeof v==='object')return '{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonicalSave(v[k])).join(',')+'}';return JSON.stringify(v)}
self.onmessage=e=>{const {id,value}=e.data;try{self.postMessage({id,value:canonicalSave(value)})}catch(err){self.postMessage({id,error:err.message})}};
