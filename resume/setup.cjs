const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname,'models','Xenova','all-MiniLM-L6-v2');
fs.mkdirSync(path.join(root,'onnx'),{recursive:true});
for(const file of ['config.json','tokenizer.json','tokenizer_config.json','onnx/model_quantized.onnx']){
  const dest = path.join(root,file);
  const valid = filePath => file.endsWith('.onnx') ?
    require('node:crypto').createHash('sha256').update(fs.readFileSync(filePath)).digest('hex') ===
      'afdb6f1a0e45b715d0bb9b11772f032c399babd23bfc31fed1c170afc848bdb1' : !!JSON.parse(fs.readFileSync(filePath,'utf8'));
  if(fs.existsSync(dest) && valid(dest)) continue;
  require('node:child_process').execFileSync('curl.exe',['-fsSL','--retry','3',
    'https://huggingface.co/Xenova/all-MiniLM-L6-v2/resolve/main/'+file,'-o',dest+'.part']);
  if(!valid(dest+'.part')) throw new Error('Unexpected model file: '+file);
  fs.renameSync(dest+'.part',dest);
}
