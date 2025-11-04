export const resumePrompt = (resumeText) => `
You are an expert AI agent for resume data extraction.
Extract all relevant details from the provided resume text ("${resumeText}") and return only valid JSON output — no explanations, no extra text.

Return data strictly in this format:
{
  "professional_summary": "",
  "skills": [""],
  "personal_info": { 
  "image": "",
  "full_name": "",
  "profession": "",
  "email": "",
  "phone": "",
  "location": "",
  "linkedin": "",
  "website": "",
},
  "experience": [
    {
      "company": "",
      "position": "",
      "start_date": "",
      "end_date": "",
      "description": "",
      "is_current": false
    }
  ],
  "projects": [
    {
      "name": "",
      "type": "",
      "description": ""
    }
  ],
  "education": [
    {
      "institution": "",
      "degree": "",
      "field": "",
      "graduation_date": "",
      "gpa": ""
    }
  ]
}

Rules:
- Output must be pure JSON (no markdown, code blocks, or text).
- Fill unavailable fields with empty strings or false.
- Ensure the JSON is always valid and properly formatted.
`;

export const summaryPrompt = (userContent) => `
You are an expert in resume writing. Enhance the following professional summary to make it compelling, concise (1–2 sentences), and ATS-friendly. Highlight key skills, experience, and career objectives. Only return the improved summary text with no additional comments or options.

User Summary:
${userContent}
`;

export const descriptionPrompt = (userContent) => `
You are an expert in resume writing. Enhance the following job description to make it compelling, concise (1–2 sentences), and ATS-friendly. Highlight key responsibilities and achievements using strong action verbs and quantifiable results where possible. Only return the improved description text with no additional comments or options.

User Description:
${userContent}
`;
