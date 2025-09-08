const express = require('express')
const multer  = require('multer')
const cors =require('cors')
const docxToPdf = require('docx-pdf');
const path=require("path");
const app = express()
app.use(express.json()); // Middleware to parse JSON Without it, req.body won’t work. middleware to read JSON body
const port = 3000
// setting up the file storage
app.use(cors());
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads")
  },
  filename: function (req, file, cb) {
    
    cb(null, file.originalname)
  }
})

const upload = multer({ storage: storage })
app.post('/convertFile', upload.single('file'), (req, res, next)=> {
  // req.file is the `file` file
  // req.body will hold the text fields, if there were any
  try {
    if(!req.file){
       return res.status(400).json({mesaage: "No file uploaded!" });
    }
// defining output file path
let outputPath =path.join(__dirname,"files",'${req.file.originalname}.pdf')
    docxToPdf(req.file.path,outputPath,(err,result)=>{

  if(err){
    console.log(err);
    return res.status(500).json({
     message:"error converting docx to pdf",
    })

     }
     res.download(outputPath,()=>{
       console.log("file downleded");
     })
     console.log('result'+result);
});
  } catch (error) {
    console.log(error)
      res.status(500).json({ message: "Something went wrong on the server." });
    
  }
})

// app.post("/", (req, res)=>{
//     res.json({
//       msg: "hi there"
//     })
// })

app.listen(port, () => {
  console.log(`Example app IS listening on port ${port}`)
})
