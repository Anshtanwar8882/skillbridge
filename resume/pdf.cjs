const Printer = require('pdfmake');
const fonts = require('pdfmake/build/vfs_fonts');
const face = weight=>Buffer.from(fonts['Roboto-'+weight+'.ttf'],'base64');
const printer = new Printer({Roboto:{normal:face('Regular'),bold:face('Medium')}});
module.exports = function pdf(data){
  const content=[
    {text:data.name,bold:true,fontSize:26,color:'#142f41'},
    {text:data.target,fontSize:15,color:'#096964',margin:[0,3,0,7]},
    {text:data.contact,fontSize:10,color:'#415769'},
    {canvas:[{type:'line',x1:0,y1:12,x2:491,y2:12,lineWidth:1.5,lineColor:'#14756f'}],margin:[0,0,0,6]}
  ];
  function section(title,text,bullets=false){
    if(!text) return;
    const rows=text.split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
    content.push({text:title.toUpperCase(),fontSize:11,characterSpacing:1.3,bold:true,
      color:'#096964',margin:[0,18,0,6],headlineLevel:1});
    if (bullets) {
      if(data.service) content.push({text:data.service,bold:true,margin:[0,0,0,6]});
      content.push({ul:rows.map(text=>({text,margin:[0,0,0,4]}))});
    } else content.push({text:rows.join('\n')});
  }
  section('Professional summary',data.summary);
  section('Core skills',data.skills);
  section('Experience',data.experience,true);
  section('Education',data.education);
  section('Certifications',data.certifications);
  return printer.createPdfKitDocument({pageSize:'A4',pageMargins:[52,48,52,48],
    info:{title:data.name+' - Resume'},defaultStyle:{fontSize:11,lineHeight:1.33,color:'#263e50'},
    pageBreakBefore:(node,following)=>node.headlineLevel===1&&!following.length,content});
};
