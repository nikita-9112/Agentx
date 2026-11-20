
import PDFDocument from "pdfkit";


export const generatePdf = async (data) =>{

  return new Promise((resolve, reject) =>{
    const doc = new PDFDocument({
      size:"A4",
      margin:50,
      info:{
        Author:"multi-agent-ai",
        Title: data.title,
        Creator:"multi-agent-ai",
      }
    })

    const chunks =[];
    doc.on("data", (chunk) =>chunks.push(chunk));
    doc.on("end",() => resolve(Buffer.concat(chunks)));
    doc.on("error", (err) => reject(err));

    // giving data to doc.

    // pushing titile
    
    doc.fillColor("#111827")
    .fontSize(28)
    .text(data.title, {
      align: "center"
    })
    


    //  if there is subtitle than to add a gap between title and subtitle.
    if(data.subtitle) {
      doc.moveDown(0.5)
    }
    // pushing titile
    doc.fillColor("#6b2780")
    .fontSize(12)
    .text(data.subtitle, {
      align: "center"
    })
    

    // to give distance of 2 line between subtitle and sections.

    doc.moveDown(2)

    // section adding

    data?.sections?.forEach((s) => {

    doc.fillColor("#111827")
      .fontSize(18)
    .text(s.heading, {
      align: "center"
    })
   

    doc.moveDown(0.5)

    s?.points?.forEach((p) =>{
      
      doc.fillColor("#374151")
      .fontSize(12)
    .text("• " +p, {
     lineGap:2
    })
   

    doc.moveDown();
    });
  });

   

  
    // footer
    doc.moveDown();

    doc.fillColor("#9CA3AF")
    .fontSize(10)
    .text("Generated my multi-agent-ai",{
      align: "center"
    })
    

    doc.end();
  })
}