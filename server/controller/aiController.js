
import Resume from "../models/Resume.js";
import { resumePrompt,summaryPrompt,descriptionPrompt} from "../prompt/system.js";
import axios from "axios"

export const enhanceProfessionalSummary = async (req, res) => {

   try {
      const { userContent } = req.body;
      if (!userContent) {
         return res.status(400).json({ message: "Missing required fields" });
      }
      

      const result = await axios.get(`https://text.pollinations.ai/${encodeURI(summaryPrompt(userContent))}`)
      const enhancedContent = result.data

      return res.status(200).json({ enhancedContent });

   }
   catch (error) {
      return res.status(400).json({ message: error.message });
   }
}

export const enhanceJobDescription = async (req, res) => {

   try {

      const { userContent } = req.body;
      if (!userContent) {
         return res.status(400).json({ message: "Missing required fields" });
      }

      const result = await axios.get(`https://text.pollinations.ai/${encodeURI(descriptionPrompt(userContent))}`)

      const enhancedContent = result.data

      return res.status(200).json({ enhancedContent });

   }
   catch (error) {
      return res.status(400).json({ message: error.message });
   }
}



export const uploadResume = async (req, res) => {

   try {

      const { resumeText, title } = req.body;
      const userId = req.userId;

      if (!resumeText) {
         return res.status(400).json({ message: "Missing required fields!!" });
      }

      try {
         const result = await axios.get(`https://text.pollinations.ai/${encodeURI(resumePrompt(resumeText))}`)
         const extractedData = result.data
         
         const parsedData = JSON.parse(JSON.stringify(extractedData));
         const newResume = await Resume.create({ userId, title, ...parsedData })
        
         return res.status(200).json({ resumeId: newResume._id });

      } catch (error) {
         console.log(error)
         return res.status(500).json({ error })
      }
   }
   catch (error) {
      return res.status(400).json({ message: error.message });
   }
}



