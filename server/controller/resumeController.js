import imageKit from "../configs/imagekIt.js";
import Resume from "../models/Resume.js";
import fs from "fs";



// controller for creating a new resume 
// POST: /api/resumes/create
export const createResume = async (req, res) => {
   try {
      const userId = req.userId;
      const { title } = req.body;  
      // create new resume
      const newResume = await Resume.create({ userId, title });
      // return success message
      return res.status(201).json({ message: "Resume created successfully", resume: newResume });
   }
   catch (error) {
      res.status(400).json({ message: error.message });
   }
}



// controller for deleting a resume 
// DELETE: /api/resumes/delete
export const deleteResume = async (req, res) => {
   try {
      const userId = req.userId;
      const { resumeId } = req.params; 
      
     const resume =  await Resume.findOneAndDelete({ userId, _id: resumeId });
      if (!resume) {
        return res.status(404).json({ message: "Resume not found!!" });
      }
      // return success message
      res.status(200).json({ message: "Resume deleted successfully" });
   }
   catch (error) {
      res.status(400).json({ message: error.message });
   }
}



// get user resume by id
// GET: /api/resumes/get
export const getResumeById = async (req, res) => {
   try {
      const userId = req.userId;
      const { resumeId } = req.params;
      
      
      const resume = await Resume.findOne({ userId, _id: resumeId });

      if (!resume) {
         return res.status(404).json({ message: "Resume not found!!" });
      }
       
      

      res.status(200).json({ resume });
   }
   catch (error) {
      res.status(400).json({ message: error.message });
   }
}
 
 




// get resume by id public
// GET: /api/resumes/public
export const getPublicResumeById = async (req, res) => {
   try {
       
      const { resumeId } = req.params;

      const resume = await Resume.findOne({ public: true, _id: resumeId });

      if (!resume) {
         return res.status(404).json({ message: "Resume not found" });
      } 

      res.status(200).json({ resume });
   }
   catch (error) {
      res.status(400).json({ message: error.message });
   }
}



 

export const updateResume = async (req, res) => {
   try {
     

      const { resumeId, resumeData, removeBackground } = req.body;
      const userId = req.userId;
      const image = req.file;

       

      // Parse data safely
      let resumeDataCopy = typeof resumeData === "string"
         ? JSON.parse(resumeData)
         : structuredClone(resumeData);

      // 🔥 Remove _id from main and nested objects
      delete resumeDataCopy._id;
      ["education", "experience", "projects", "skills"].forEach((key) => {
         if (Array.isArray(resumeDataCopy[key])) {
            resumeDataCopy[key] = resumeDataCopy[key].map((item) => {
               const { _id, ...rest } = item; // remove nested _id
               return rest;
            });
         }
      });

      // 🖼️ If image uploaded
      if (image) {
         const imageBufferData = fs.createReadStream(image.path);
         const response = await imageKit.files.upload({
            file: imageBufferData,
            fileName: "resume.png",
            folder: "user-resumes",
            transformation: {
               pre:
                  "w-300,h-300,fo-face,z-0.75" +
                  (removeBackground ? ",e-bgremove" : ""),
            },
         });
         resumeDataCopy.personal_info.image = response.url;
      }

      // ✅ Safe update query
      const resume = await Resume.findOneAndUpdate(
         { _id: resumeId, userId },
         { $set: resumeDataCopy },
         { new: true }
      );

      if (!resume) {
         return res.status(404).json({ message: "Resume not found." });
      }

       
      return res.status(200).json({ message: "Saved successfully.", resume });
   } catch (error) {
      console.error("🔥 ERROR in updateResume:", error);
      return res.status(400).json({ message: error.message });
   }
};






