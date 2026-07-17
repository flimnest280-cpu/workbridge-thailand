import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize GoogleGenAI client lazy / safely
let ai: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY environment variable is not set!");
    }
    ai = new GoogleGenAI({
      apiKey: apiKey || "",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return ai;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Self-healing logo backup check for both jpg and png
  const logoPath = path.join(process.cwd(), "src", "assets", "logo.jpg");
  const backupLogoPath = path.join(process.cwd(), "src", "assets", "logo_backup.jpg");
  const pngLogoPath = path.join(process.cwd(), "src", "assets", "logo.png");
  const backupPngLogoPath = path.join(process.cwd(), "src", "assets", "logo_backup.png");

  try {
    // 1. Handle logo.jpg self-healing & backup
    if (fs.existsSync(logoPath)) {
      if (!fs.existsSync(backupLogoPath)) {
        fs.copyFileSync(logoPath, backupLogoPath);
        console.log("Branding Backup: logo.jpg successfully backed up to logo_backup.jpg");
      }
    } else {
      console.warn("Branding Alert: logo.jpg is missing!");
      if (fs.existsSync(backupLogoPath)) {
        fs.copyFileSync(backupLogoPath, logoPath);
        console.log("Branding Self-Healing: logo.jpg successfully restored from backup");
      } else if (fs.existsSync(pngLogoPath)) {
        fs.copyFileSync(pngLogoPath, logoPath);
        console.log("Branding Self-Healing: logo.jpg successfully restored from logo.png");
      } else if (fs.existsSync(backupPngLogoPath)) {
        fs.copyFileSync(backupPngLogoPath, logoPath);
        console.log("Branding Self-Healing: logo.jpg successfully restored from logo_backup.png");
      }
    }

    // 2. Handle logo.png self-healing & backup
    if (fs.existsSync(pngLogoPath)) {
      if (!fs.existsSync(backupPngLogoPath)) {
        fs.copyFileSync(pngLogoPath, backupPngLogoPath);
        console.log("Branding Backup: logo.png successfully backed up to logo_backup.png");
      }
    } else {
      console.warn("Branding Alert: logo.png is missing!");
      if (fs.existsSync(backupPngLogoPath)) {
        fs.copyFileSync(backupPngLogoPath, pngLogoPath);
        console.log("Branding Self-Healing: logo.png successfully restored from backup");
      } else if (fs.existsSync(logoPath)) {
        fs.copyFileSync(logoPath, pngLogoPath);
        console.log("Branding Self-Healing: logo.png successfully restored from logo.jpg");
      } else if (fs.existsSync(backupLogoPath)) {
        fs.copyFileSync(backupLogoPath, pngLogoPath);
        console.log("Branding Self-Healing: logo.png successfully restored from logo_backup.jpg");
      }
    }
  } catch (err) {
    console.error("Branding Self-Healing failed:", err);
  }

  app.use(express.json());

  // API health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // AI Job Matching Endpoint
  app.post("/api/ai/match-jobs", async (req, res) => {
    try {
      const { skills, salary, province, experience, jobs, lang } = req.body;
      if (!jobs || !Array.isArray(jobs)) {
        return res.status(400).json({ error: "jobs array is required" });
      }

      const parsedSalary = parseFloat(salary) || 0;
      const parsedExperience = parseFloat(experience) || 0;

      // 1. Run quick initial local programmatic scoring to find top candidates
      const scoredJobs = jobs.map((job: any) => {
        let score = 50; // base score

        // Province Match (Weight: 20)
        const jobLoc = (job.location || "").toLowerCase().trim();
        const userLoc = (province || "All").toLowerCase().trim();
        if (jobLoc === "all" || userLoc === "all" || jobLoc.includes(userLoc) || userLoc.includes(jobLoc)) {
          score += 20;
        } else {
          score -= 10;
        }

        // Salary Match (Weight: 25)
        if (job.salary >= parsedSalary) {
          score += 25;
        } else if (parsedSalary > 0) {
          const gapRatio = (parsedSalary - job.salary) / parsedSalary;
          const deduction = Math.min(25, Math.round(gapRatio * 40));
          score += (25 - deduction);
        } else {
          score += 25;
        }

        // Skills Match (Weight: 35)
        const cleanSkills = (skills || "").toLowerCase().split(/[\s,;+]+/).filter((s: string) => s.length > 1);
        const jobText = `${job.title} ${job.description || ""} ${job.category || ""}`.toLowerCase();
        let matches = 0;
        for (const skill of cleanSkills) {
          if (jobText.includes(skill)) {
            matches++;
          }
        }
        if (cleanSkills.length > 0) {
          const matchRatio = matches / Math.min(cleanSkills.length, 3);
          score += Math.round(matchRatio * 35);
        } else {
          score += 15;
        }

        // Experience Match (Weight: 20)
        const expMatchNoExp = /(no experience|entry level|welcome new graduate|any level)/i.test(jobText);
        const expYearsMatch = jobText.match(/(\d+)\s*(years|yr|year|ปี)/i);
        if (parsedExperience >= 3) {
          score += 20;
        } else if (parsedExperience === 0) {
          if (expMatchNoExp) {
            score += 20;
          } else if (expYearsMatch) {
            const reqYears = parseInt(expYearsMatch[1]);
            if (reqYears > 1) {
              score -= 15;
            } else {
              score += 10;
            }
          } else {
            score += 15;
          }
        } else {
          if (expYearsMatch) {
            const reqYears = parseInt(expYearsMatch[1]);
            if (parsedExperience >= reqYears) {
              score += 20;
            } else {
              score += 5;
            }
          } else {
            score += 20;
          }
        }

        const finalScore = Math.max(0, Math.min(100, score));
        return {
          ...job,
          initialScore: finalScore,
        };
      });

      // Sort and get top 5 jobs for deep AI explanation
      const topJobs = scoredJobs
        .sort((a: any, b: any) => b.initialScore - a.initialScore)
        .slice(0, 5);

      if (topJobs.length === 0) {
        return res.json({ matchedJobs: [] });
      }

      // 2. Call Gemini to generate personalized analysis and refine scores for these top 5
      const client = getGeminiClient();
      
      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          {
            role: "user",
            parts: [
              {
                text: `You are the WorkBridge Thailand AI Matcher.
We have a job seeker with these preferences:
- Skills: ${skills || "General labor"}
- Expected Salary: ฿${parsedSalary.toLocaleString()} per month
- Preferred Province: ${province || "Anywhere in Thailand"}
- Years of Experience: ${parsedExperience} years

And here are the top 5 job listings:
${topJobs.map((job: any, index: number) => `
Job #${index + 1}:
ID: ${job.id}
Title: ${job.title}
Employer: ${job.employerName}
Salary: ฿${job.salary.toLocaleString()}/month
Location: ${job.location}
Description: ${job.description}
Required Documents: ${job.requiredDocs?.join(", ") || "None"}
Application Fee: ฿${job.applicationFee}
Programmatic Match Score Estimate: ${job.initialScore}%
`).join("\n---\n")}

Please generate a professional, warm, encouraging evaluation of these jobs for the seeker.
You must output a valid JSON array of objects representing the matched jobs.
For each job, refine the match score (integer 0-100) based on deep contextual semantic compatibility of their skills with the description, and write a personalized explanation ("aiReason") in the user's preferred language (Language code: "${lang || 'en'}").

The "aiReason" MUST be written in the language specified (Language: ${lang || 'en'} - 'th' for Thai, 'my' for Burmese, 'lo' for Lao, 'km' for Khmer, and 'en' for English).
The format of "aiReason" should explain:
- Why it matches (skills alignment, salary expectations, preferred province)
- Highlight any special requirement, like: "Requires 1 year of experience" or "Documents required: Passport"
- Give an encouraging cross-border tip or action step for applying.

Output MUST be a raw JSON array of objects exactly like this:
[
  {
    "id": "job-id-1",
    "score": 92,
    "aiReason": "Personalized explanation in the selected language"
  },
  ...
]

Do not include any markdown wrapper or backticks like \`\`\`json. Output ONLY the raw JSON string.`
              }
            ]
          }
        ]
      });

      const responseText = response.text || "[]";
      // Sanitize responseText in case it contains backticks
      const cleanJsonStr = responseText.replace(/```json/g, "").replace(/```/g, "").trim();
      const aiResults = JSON.parse(cleanJsonStr);

      // Merge AI scores and explanations into our top jobs
      const finalMatchedJobs = topJobs.map((job: any) => {
        const aiMatch = Array.isArray(aiResults) ? aiResults.find((r: any) => r.id === job.id) : null;
        return {
          ...job,
          score: aiMatch ? aiMatch.score : job.initialScore,
          aiReason: aiMatch ? aiMatch.aiReason : `Matches based on your skills, salary, and location in ${job.location}.`
        };
      }).sort((a: any, b: any) => b.score - a.score);

      res.json({ matchedJobs: finalMatchedJobs });
    } catch (error: any) {
      console.error("Gemini Match error:", error);
      res.status(500).json({ error: error.message || "Failed to process AI Job Matching" });
    }
  });

  // AI Resume Polish Endpoint
  app.post("/api/ai/resume-polish", async (req, res) => {
    try {
      const { action, targetRole, currentSummary, skills, company, role, description, currentSkills, lang } = req.body;
      const client = getGeminiClient();

      let prompt = "";
      let responseSchema: any = null;

      const languageLabel = lang === 'th' ? "Thai" : lang === 'my' ? "Burmese" : "English";

      if (action === "polish-summary") {
        prompt = `You are an expert resume writer and career advisor.
Optimize the following professional resume summary for a candidate applying for the target role: "${targetRole}".
The current summary is: "${currentSummary || ""}".
Relevant skills: ${skills ? skills.join(", ") : "None specified"}.

Rewrite it to be highly compelling, professional, action-oriented, and perfectly tailored for the target role. It should be 2-3 sentences.
You MUST write the response in ${languageLabel}.
Return your output as a JSON object with the key "polishedSummary".`;

        responseSchema = {
          type: Type.OBJECT,
          properties: {
            polishedSummary: {
              type: Type.STRING,
              description: "The professionally polished summary in the requested language."
            }
          },
          required: ["polishedSummary"]
        };
      } else if (action === "polish-experience") {
        prompt = `You are an expert resume writer.
Polish the work experience description for a candidate applying for the target role: "${targetRole}".
Company: "${company || ""}"
Role: "${role || ""}"
Current Description: "${description || ""}"

Rewrite the description to use strong action verbs, professional phrasing, and structure it beautifully. Highlight transferrable vocational skills relevant to the target role.
You MUST write the response in ${languageLabel}.
Return your output as a JSON object with the key "polishedDescription".`;

        responseSchema = {
          type: Type.OBJECT,
          properties: {
            polishedDescription: {
              type: Type.STRING,
              description: "The polished job duties and accomplishments in the requested language."
            }
          },
          required: ["polishedDescription"]
        };
      } else if (action === "suggest-skills") {
        prompt = `You are a professional corporate recruiter.
Identify 5 to 8 of the most critical, high-impact vocational and soft skills for a candidate applying for the target role: "${targetRole}".
Existing skills to avoid repeating: ${currentSkills ? currentSkills.join(", ") : "None"}.

Return the suggested skills as a list of short phrases or words.
You MUST write the response in ${languageLabel}.
Return your output as a JSON object with the key "suggestedSkills" which is an array of strings.`;

        responseSchema = {
          type: Type.OBJECT,
          properties: {
            suggestedSkills: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "An array of suggested skills or professional keywords."
            }
          },
          required: ["suggestedSkills"]
        };
      } else {
        return res.status(400).json({ error: "Invalid action type" });
      }

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: responseSchema,
          systemInstruction: "You are the WorkBridge Thailand AI Career Expert. You help workers from Myanmar and Thailand build professional, clean, ATS-optimized resume records to get hired instantly."
        }
      });

      const responseText = response.text || "{}";
      const parsed = JSON.parse(responseText.trim());
      res.json(parsed);

    } catch (error: any) {
      console.error("AI Resume Polish error:", error);
      res.status(500).json({ error: error.message || "Failed to process AI Resume optimization" });
    }
  });

  // AI Chat Endpoint
  app.post("/api/ai/chat", async (req, res) => {
    try {
      const { messages } = req.body;
      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: "messages array is required" });
      }

      const client = getGeminiClient();
      
      // Map the incoming messages to standard Gemini Content structure
      // Expected incoming message: { role: 'user' | 'assistant', content: string }
      const contents = messages.map(msg => ({
        role: msg.role === "assistant" ? "model" : "user",
        parts: [{ text: msg.content }]
      }));

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
          systemInstruction: `You are the WorkBridge Thailand AI Assistant, a friendly and professional cross-border employment advisor.
WorkBridge Thailand is an official platform linking Myanmar workers with Thai employers, offering jobs, document verification, application fee management, and location mapping of recruitment centers.

Your task is to answer user inquiries warmly and professionally. You must cover topics such as:
1. How to apply for a job on WorkBridge Thailand (searching jobs, choosing job seeker profile, clicking "Apply", uploading documents, tracking status).
2. Required documents for Myanmar workers to work in Thailand legally (passport, pink card/work permit, visa, overseas worker identification card (OWIC), medical certificate, contract).
3. Resume tips (clear contact details, work history, language skills like Burmese, Thai, or English, skills and experience, keeping it simple and professional).
4. Interview tips (dressing neatly, arriving/connecting early, practicing common questions about experience, being polite and enthusiastic, explaining why you want to work in Thailand).

Structure your responses beautifully using markdown, bullet points, and bold text for readability. Keep answers focused, clear, and highly supportive of migrant workers seeking opportunities in Thailand.
Provide answers in the user's language (e.g. English, Thai, or Burmese). Default to the language the user asked in. Ensure your tone is humble, polite, and encouraging.`
        }
      });

      res.json({ text: response.text });
    } catch (error: any) {
      console.error("Gemini API error:", error);
      res.status(500).json({ error: error.message || "Failed to generate response from Gemini API" });
    }
  });

  // Vite middleware for development or serving production build
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
